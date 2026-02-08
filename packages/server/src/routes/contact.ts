import { Hono } from 'hono';
import type { ContactFormData, ApiResponse } from '@wen/shared';

const contactRoute = new Hono();

// Simple in-memory rate limiting
const submissions = new Map<string, number[]>();
const RATE_LIMIT_WINDOW = 60_000; // 1 minute
const RATE_LIMIT_MAX = 3;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const times = submissions.get(ip) || [];
  const recent = times.filter((t) => now - t < RATE_LIMIT_WINDOW);
  submissions.set(ip, recent);
  return recent.length >= RATE_LIMIT_MAX;
}

contactRoute.post('/contact', async (c) => {
  const ip = c.req.header('x-forwarded-for') || 'unknown';

  if (isRateLimited(ip)) {
    const response: ApiResponse = {
      success: false,
      error: 'Demasiados intentos. Espera un momento.',
    };
    return c.json(response, 429);
  }

  try {
    const body = await c.req.json<ContactFormData>();

    // Validate
    if (!body.name || !body.email || !body.message) {
      const response: ApiResponse = {
        success: false,
        error: 'Todos los campos son requeridos.',
      };
      return c.json(response, 400);
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      const response: ApiResponse = {
        success: false,
        error: 'Email inválido.',
      };
      return c.json(response, 400);
    }

    // Record submission for rate limiting
    const times = submissions.get(ip) || [];
    times.push(Date.now());
    submissions.set(ip, times);

    // TODO: Send email via email service (e.g., Resend, SendGrid)
    // For now, log the contact form submission
    console.log('📬 New contact form submission:', {
      name: body.name,
      email: body.email,
      message: body.message.substring(0, 100),
    });

    const response: ApiResponse = {
      success: true,
      data: { message: '¡Mensaje enviado! Te responderé pronto.' },
    };
    return c.json(response);
  } catch {
    const response: ApiResponse = {
      success: false,
      error: 'Error procesando la solicitud.',
    };
    return c.json(response, 500);
  }
});

export { contactRoute };
