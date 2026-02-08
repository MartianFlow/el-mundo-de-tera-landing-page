import { Hono } from 'hono';
import { serveStatic } from '@hono/node-server/serve-static';

const staticRoute = new Hono();

// In production, serve the built client assets
if (process.env.NODE_ENV === 'production') {
  staticRoute.use(
    '/*',
    serveStatic({
      root: '../client/dist',
    }),
  );

  // SPA fallback — serve index.html for all non-API, non-asset routes
  staticRoute.use(
    '*',
    serveStatic({
      root: '../client/dist',
      rewriteRequestPath: () => '/index.html',
    }),
  );
}

export { staticRoute };
