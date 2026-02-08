import { useState, type FormEvent } from 'react';
import { ARTIST_INFO } from '@wen/shared';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('sent');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contacto" className="py-24 px-6 md:px-12 bg-warm-50">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-warm-800 text-center mb-4">
          Contacto
        </h2>
        <p className="font-body text-warm-600 text-center mb-12">
          ¿Quieres una libreta personalizada? Escríbeme.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block font-body text-sm font-medium text-warm-700 mb-1">
              Nombre
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-warm-300 bg-white font-body text-warm-800 focus:outline-none focus:ring-2 focus:ring-leather focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="email" className="block font-body text-sm font-medium text-warm-700 mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-warm-300 bg-white font-body text-warm-800 focus:outline-none focus:ring-2 focus:ring-leather focus:border-transparent"
            />
          </div>
          <div>
            <label htmlFor="message" className="block font-body text-sm font-medium text-warm-700 mb-1">
              Mensaje
            </label>
            <textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-warm-300 bg-white font-body text-warm-800 focus:outline-none focus:ring-2 focus:ring-leather focus:border-transparent resize-none"
            />
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-3 bg-warm-800 text-cream rounded-full font-body font-medium hover:bg-warm-700 transition-colors disabled:opacity-50"
          >
            {status === 'sending' ? 'Enviando...' : status === 'sent' ? '¡Enviado!' : 'Enviar mensaje'}
          </button>
          {status === 'error' && (
            <p className="text-red-600 text-sm font-body text-center">
              Error al enviar. Intenta de nuevo o escribe a {ARTIST_INFO.email}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
