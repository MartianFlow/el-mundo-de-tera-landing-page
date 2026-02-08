import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { logger } from 'hono/logger';
import { healthRoute } from './routes/health';
import { contactRoute } from './routes/contact';
import { staticRoute } from './routes/static';

const app = new Hono();

// Middleware
app.use('*', logger());
app.use('/api/*', cors());

// API routes
app.route('/api', healthRoute);
app.route('/api', contactRoute);

// Static file serving for production SPA
app.route('/', staticRoute);

export { app };
