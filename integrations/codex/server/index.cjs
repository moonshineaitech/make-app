#!/usr/bin/env node
const { McpServer } = require('@modelcontextprotocol/server');
const { StdioServerTransport } = require('@modelcontextprotocol/server/stdio');
const { z } = require('zod');
const service = require('./service.cjs');
const server = new McpServer({ name: 'appdock', version: require('../package.json').version });
const result = value => ({ content: [{ type: 'text', text: JSON.stringify(value) }], structuredContent: value });
const guarded = handler => async args => {
  try { return result(await handler(args)); }
  catch (error) { return { isError: true, content: [{ type: 'text', text: error.message }] }; }
};
const localRead = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const localWrite = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false };
server.registerTool('inspect_project', {
  title: 'Inspect a local project',
  description: 'Detect launch requirements without running project code or installing packages. Returns a read-only preflight review with bounded project-file measurements, named example settings and available temporary space; measurements are not export size. Review notices before creating. Example setting values are not returned. Use the current workspace root.',
  inputSchema: z.object({ path: z.string().min(1), target: z.string().optional() }), annotations: localRead
}, guarded(service.inspect));
server.registerTool('make_executable', {
  title: 'Make an app for this project',
  description: 'Create a native app for this host or export an existing static build with format web. Only path is required. Output defaults to a fresh name in the sibling Make App Outputs folder. Packaging may run dependency/build scripts in a temporary snapshot. The finished app is not automatically opened. Standalone desktop apps include their project and supported runtime; the original source folder and Unsloppable.io are not required on the receiving computer. Use previousApp with an earlier standalone app when updating a moved project to retain its identity and managed save location. Returns a private local downloadFile for manual sharing. Web exports need HTTPS hosting.',
  inputSchema: z.object({ path: z.string().min(1), output: z.string().min(1).optional(), target: z.string().optional(), format: z.enum(['desktop', 'web']).optional(), compression: z.enum(['balanced','fast','compact']).optional(), previousApp: z.string().min(1).optional() }),
  annotations: { ...localWrite, openWorldHint: true }
}, guarded(service.make));
server.registerTool('list_projects', {
  title: 'Find saved local projects', description: 'Discover saved local Codex projects. Other harnesses can pass their workspace path directly.',
  inputSchema: z.object({}), annotations: localRead
}, guarded(service.projects));
server.registerTool('open_project', {
  title: 'Open the executable converter', description: 'Open Unsloppable.io with a project selected; does not start project code.',
  inputSchema: z.object({ path: z.string().min(1) }), annotations: localWrite
}, guarded(service.open));
server.registerPrompt('make-app', {
  title: 'Make an app for this project', description: 'Inspect the workspace and create a native app or an installable static web export.',
  argsSchema: z.object({ path: z.string(), format: z.enum(['desktop', 'web']).optional() })
}, ({ path, format = 'desktop' }) => ({ messages: [{ role: 'user', content: { type: 'text', text:
  `Use Unsloppable.io to inspect the local project at ${JSON.stringify(path)} and create ${format === 'web' ? 'an installable static web export' : 'a native desktop app'}. Use the default output unless I specified one. If several executable targets exist and my request does not select one, ask which to use. Packaging may run dependency/build scripts in a temporary snapshot. Return downloadFile (or executable if unavailable) as a clickable local file link, plus prerequisites. Do not open the finished application or publish/upload anything unless the user asks.`
} }] }));
server.connect(new StdioServerTransport()).catch(error => { console.error(error.message); process.exitCode = 1; });
