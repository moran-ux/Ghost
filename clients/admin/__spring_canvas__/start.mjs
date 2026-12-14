import http from 'node:http';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

// Preview-only stand-in for the Ghost backend, which vite-backend-proxy.ts
// probes at startup. Every request gets an explicit answer; unknown ones get 404.
const fake = http.createServer((req, res) => {
  const url = req.url || '';
  res.setHeader('content-type', 'application/json');
  if (url.startsWith('/ghost/api/admin/site')) {
    res.end(JSON.stringify({ site: { url: `http://127.0.0.1:${fake.address().port}/`, title: 'Ghost' } }));
    return;
  }
  res.statusCode = 404;
  res.end(JSON.stringify({ errors: [{ message: 'Not supported in preview' }] }));
});
await new Promise((r) => fake.listen(0, '127.0.0.1', r));
process.env.GHOST_URL = `http://127.0.0.1:${fake.address().port}/`;
const port = process.env.PORT || '5174';
const require = createRequire(path.join(process.cwd(), 'package.json'));
const vitePkg = require.resolve('vite/package.json');
process.argv = [process.argv[0], 'vite', '--port', port];
await import(pathToFileURL(path.join(path.dirname(vitePkg), 'bin/vite.js')).href);
