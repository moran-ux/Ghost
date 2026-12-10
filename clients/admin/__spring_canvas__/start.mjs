import { createServer, loadConfigFromFile } from 'vite';

const port = Number(process.env.PORT || 5173);
const loaded = await loadConfigFromFile({ command: 'serve', mode: 'development' }, undefined, process.cwd());
const flatten = (p) => (Array.isArray(p) ? p.flatMap(flatten) : [p]);
const plugins = flatten(loaded.config.plugins ?? []).filter((p) => p && p.name !== 'ghost-backend-proxy');
const server = await createServer({
  ...loaded.config,
  configFile: false,
  plugins,
  server: { ...(loaded.config.server ?? {}), host: '127.0.0.1', port, strictPort: true },
});
await server.listen();
server.printUrls();
