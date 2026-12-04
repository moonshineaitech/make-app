'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const crypto = require('node:crypto');
const { createRequire } = require('node:module');
const { prepare, prepareSource } = require('../scripts/prepare-build-tools.cjs');
const root = path.resolve(process.env.MAKE_APP_TEST_BUILD_TOOLS_ROOT || path.join(__dirname, '..'));
const installed = createRequire(path.join(root, 'package.json'));
const tar = installed('tar');
const gypFile = installed.resolve('node-gyp/package.json');
const digest = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

async function fixture(t) {
  const folder = await fs.mkdtemp(path.join(os.tmpdir(), 'make-app-build-tools-'));
  t.after(() => fs.rm(folder, { recursive: true, force: true }));
  return folder;
}

test('the pinned tar adaptation is idempotent and refuses an unknown installer', async () => {
  const result = await prepare(root);
  assert.equal(result.passed, true);
  assert.equal((await prepare(root)).changed, false);
  const source = await fs.readFile(path.join(path.dirname(gypFile), 'lib/install.js'), 'utf8');
  assert.equal(prepareSource(source.replace(/\n/g, '\r\n')).changed, false);
  assert.throws(() => prepareSource(source + '\n// unreviewed change\n'), /Unrecognized/);
});

test('builder archive creation and cached-tool extraction work with patched tar', async t => {
  const folder = await fixture(t);
  const source = path.join(folder, 'source');
  const output = path.join(folder, 'tool');
  await fs.mkdir(path.join(source, 'package'), { recursive: true });
  await fs.writeFile(path.join(source, 'package/tool.txt'), 'cached tool bytes');
  const archive = path.join(folder, 'tool.tar.gz');
  const fromBuilder = createRequire(installed.resolve('app-builder-lib/package.json'));
  const builderTar = fromBuilder('tar');
  await builderTar.create({ file: archive, gzip: true, portable: true, cwd: source }, ['package']);
  const { extractArchive } = fromBuilder('./out/util/electronGet.js');
  await extractArchive(archive, output);
  assert.equal(await fs.readFile(path.join(output, 'tool.txt'), 'utf8'), 'cached tool bytes');
});

test('actual node-gyp streams headers, keeps checksum validation and rejects archive escapes', async t => {
  await prepare(root);
  const install = installed(path.join(path.dirname(gypFile), 'lib/install.js'));
  const folder = await fixture(t);
  const library = Buffer.from('fixture import library');
  const makeArchive = async entries => Buffer.from(await new Response(tar.create({ gzip: true, preservePaths: true }, entries)).arrayBuffer());
  const good = await makeArchive([
    new tar.WriteEntry({ path: 'node-v24.0.0/include/node/test.h' }, 'header contents'),
    new tar.WriteEntry({ path: 'node-v24.0.0/ignored.txt' }, 'not a header')
  ]);
  const bad = await makeArchive([
    new tar.WriteEntry({ path: 'node-v24.0.0/include/node/test.h' }, 'header contents'),
    new tar.WriteEntry({ path: 'node-v24.0.0/../../escape.h' }, 'must not escape')
  ]);
  let mode = 'good';
  const server = http.createServer((request, response) => {
    const bytes = mode === 'escape' ? bad : good;
    if (request.url.endsWith('-headers.tar.gz')) response.end(bytes);
    else if (request.url.endsWith('/node.lib')) response.end(library);
    else if (request.url.endsWith('/SHASUMS256.txt')) {
      response.end(`${mode === 'checksum' ? '0'.repeat(64) : digest(bytes)}  node-v24.0.0-headers.tar.gz\n` +
        `${digest(library)}  win-x64/node.lib\n`);
    } else { response.writeHead(404); response.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => new Promise(resolve => { server.close(resolve); server.closeAllConnections(); }));
  const url = `http://127.0.0.1:${server.address().port}`;
  for (const scenario of ['good', 'checksum', 'escape']) {
    mode = scenario;
    const devDir = path.join(folder, scenario);
    let rolledBack = false;
    const gyp = {
      devDir, version: '12.4.0', package: { installVersion: 11 },
      opts: { target: '24.0.0', target_arch: 'x64', 'dist-url': url, noproxy: '*' },
      commands: { remove: async ([version]) => {
        assert.equal(version, '24.0.0');
        rolledBack = true;
        await fs.rm(path.join(devDir, version), { recursive: true, force: true });
      } }
    };
    if (scenario === 'good') {
      await install(gyp, []);
      assert.equal(await fs.readFile(path.join(devDir, '24.0.0/include/node/test.h'), 'utf8'), 'header contents');
      await assert.rejects(fs.access(path.join(devDir, '24.0.0/ignored.txt')));
      if (process.platform === 'win32') assert.deepEqual(await fs.readFile(path.join(devDir, '24.0.0/x64/node.lib')), library);
      assert.equal(rolledBack, false);
    } else {
      await assert.rejects(install(gyp, []), scenario === 'checksum' ? /checksum/ : /extract/);
      assert.equal(rolledBack, true);
      await assert.rejects(fs.access(path.join(devDir, '24.0.0/include/node/test.h')));
    }
  }
  await assert.rejects(fs.access(path.join(folder, 'escape.h')));
});
