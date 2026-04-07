'use client';

import { useForm } from 'react-hook-form';
import { sendContactMessage } from '@/app/actions/contact';
import { useToast } from '@/contexts/ToastContext';

interface ContactFormData {
  nombre: string;
  email: string;
  mensaje: string;
}

export default function ContactSection() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<ContactFormData>();
  const { addToast } = useToast();

  const onSubmit = async (data: ContactFormData) => {
    const result = await sendContactMessage(data);
    if (result.success) {
      addToast('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
      reset();
    } else {
      addToast('Error al enviar el mensaje. Por favor, inténtalo de nuevo.', 'error');
    }
  };

  return (
    <section id="contacto" className="py-24 relative overflow-hidden border-t border-cyan-500/20">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10"></div>
      
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent"></div>
      
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px]"></div>
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Contacto</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Hablemos de tu proyecto</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto">
              ¿Tienes una idea en mente? Nos encantaría escucharla. Envíanos un mensaje y te responderemos lo antes posible.
            </p>
          </div>

          <div className="grid md:grid-cols-5 gap-8 items-start">
            <div className="md:col-span-2 space-y-6">
              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white/50 text-sm">Email</div>
                    <div className="text-white font-medium">goliancompany@gmail.com</div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20">
                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white/50 text-sm">Teléfono</div>
                    <div className="text-white font-medium">+34 671 060 783</div>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-6 border border-white/5 hover:border-cyan-500/30 transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-white/50 text-sm">Ubicación</div>
                    <div className="text-white font-medium">Sevilla, España</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-3">
              <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-3xl p-8 border border-white/5" role="form" aria-labelledby="contact-form-title">
                <div className="space-y-6">
                  <div>
                    <label htmlFor="contact-nombre" className="block text-sm font-medium text-white/70 mb-2">
                      Nombre
                    </label>
                    <input
                      type="text"
                      id="contact-nombre"
                      {...register('nombre', { required: 'Este campo es obligatorio' })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                      placeholder="Tu nombre"
                      aria-describedby={errors.nombre ? "contact-nombre-error" : undefined}
                      aria-invalid={!!errors.nombre}
                    />
                    {errors.nombre && (
                      <p id="contact-nombre-error" className="text-red-400 text-sm mt-2 flex items-center gap-1" role="alert">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.nombre.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-white/70 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      {...register('email', {
                        required: 'Este campo es obligatorio',
                        pattern: { value: /^\S+@\S+$/i, message: 'Email inválido' }
                      })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300"
                      placeholder="tu@email.com"
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="text-red-400 text-sm mt-2 flex items-center gap-1" role="alert">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-mensaje" className="block text-sm font-medium text-white/70 mb-2">
                      Mensaje
                    </label>
                    <textarea
                      id="contact-mensaje"
                      rows={4}
                      {...register('mensaje', { required: 'Este campo es obligatorio' })}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all duration-300 resize-none"
                      placeholder="Cuéntanos sobre tu proyecto..."
                      aria-describedby={errors.mensaje ? "contact-mensaje-error" : undefined}
                      aria-invalid={!!errors.mensaje}
                    ></textarea>
                    {errors.mensaje && (
                      <p id="contact-mensaje-error" className="text-red-400 text-sm mt-2 flex items-center gap-1" role="alert">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {errors.mensaje.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-describedby={isSubmitting ? "contact-submit-status" : undefined}
                  >
                    <span className="flex items-center justify-center gap-2">
                      {isSubmitting ? (
                        <>
                          <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Enviando...
                        </>
                      ) : (
                        <>
                          Enviar Mensaje
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </>
                      )}
                    </span>
                    {isSubmitting && <span id="contact-submit-status" className="sr-only">Enviando mensaje</span>}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}