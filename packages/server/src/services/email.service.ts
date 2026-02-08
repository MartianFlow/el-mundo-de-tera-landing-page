import type { ContactFormData } from '@wen/shared';

/**
 * Email service placeholder.
 * Replace with your preferred email provider (Resend, SendGrid, etc.)
 */
export async function sendContactEmail(data: ContactFormData): Promise<boolean> {
  // TODO: Implement with real email provider
  console.log('📧 Would send email:', {
    to: 'contacto@elmundodetera.com',
    from: data.email,
    subject: `Nuevo mensaje de ${data.name}`,
    body: data.message,
  });

  return true;
}
