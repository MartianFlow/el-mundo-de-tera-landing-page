import { Hono } from 'hono';
import type { HealthCheckResponse } from '@wen/shared';

const healthRoute = new Hono();

healthRoute.get('/health', (c) => {
  const response: HealthCheckResponse = {
    status: 'ok',
    timestamp: new Date().toISOString(),
  };
  return c.json(response);
});

export { healthRoute };
