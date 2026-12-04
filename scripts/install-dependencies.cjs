'use strict';

const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { prepare } = require('./prepare-build-tools.cjs');

async function install() {
  const npm = process.env.npm_execpath;
  if (!npm) throw new Error('Run npm run setup from the source checkout.');
  const root = path.resolve(__dirname, '..');
  const run = args => {
    const result = spawnSync(process.execPath, [npm, ...args], { cwd: root, stdio: 'inherit', windowsHide: true });
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(`Dependency setup failed during npm ${args[0]} (exit ${result.status}).`);
  };
  // Dependency install hooks can compile native modules before root postinstall.
  // Prepare the reviewed header extractor before any of those hooks can run.
  run(['ci', '--ignore-scripts', '--no-audit', '--no-fund']);
  console.log(JSON.stringify(await prepare(root)));
  run(['rebuild', '--foreground-scripts']);
  await require('./prepare-terminal.cjs').prepare();
}

install().catch(error => { console.error(error.message); process.exitCode = 1; });
