'use client';

import Link from 'next/link';

export default function PresupuestosPage() {
  const services = [
    {
      title: "Restaurantes",
      description: "Soluciones completas para la digitalización de tu restaurante",
      icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
      items: ["Apps web para pedidos online", "Integración con Stripe", "Envío automático a cocina", "Sistema de gestión completo"],
      gradient: "from-cyan-500 to-blue-500",
      link: "/presupuestos/restaurantes"
    },
    {
      title: "Consultoría",
      description: "Automatización inteligente para optimizar tus procesos",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
      items: ["Análisis de procesos actuales", "Diseño de soluciones personalizadas", "Implementación de automatizaciones", "Optimización para cualquier sector"],
      gradient: "from-purple-500 to-pink-500",
      link: "/presupuestos/consultoria"
    }
  ];

  const steps = [
    { number: "01", title: "Solicita tu Presupuesto", description: "Completa el formulario con los detalles de tu proyecto" },
    { number: "02", title: "Análisis y Propuesta", description: "Nuestro equipo analiza tus necesidades y crea una propuesta personalizada" },
    { number: "03", title: "Implementación", description: "Desarrollamos y desplegamos tu solución con soporte continuo" }
  ];

  return (
    <div className="min-h-screen">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10"></div>
        <div className="absolute inset-0 grid-pattern"></div>
        
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px]"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-cyan-400 text-sm font-medium">Sin compromiso</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6">
            Solicita tu <span className="text-gradient">Presupuesto</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/60 max-w-3xl mx-auto">
            Elige el servicio perfecto para tu negocio. Nuestros expertos te ayudarán a encontrar la solución ideal.
          </p>
        </div>
      </section>

      <section className="py-20 relative border-t border-cyan-500/20">
        <div className="absolute inset-0 dots-pattern opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Servicios</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Nuestros Servicios</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <Link key={index} href={service.link} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
                
                <div className="relative h-full glass rounded-3xl overflow-hidden border border-white/5 group-hover:border-white/20 transition-all duration-500 card-hover">
                  <div className={`bg-gradient-to-r ${service.gradient} p-6`}>
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-white/20">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                        <p className="text-white/80 text-sm">{service.description}</p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <ul className="space-y-3 mb-6">
                      {service.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-3">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`}></div>
                          <span className="text-white/70">{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className={`inline-flex items-center gap-2 text-sm font-medium bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-300`}>
                      Solicitar Presupuesto
                      <svg className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative border-t border-cyan-500/20">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-purple-500/5 to-cyan-500/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Proceso</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">¿Cómo Funciona?</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {steps.map((step, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative glass rounded-2xl p-8 text-center border border-white/5 group-hover:border-cyan-500/30 transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl font-bold text-gradient">{step.number}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-white/50">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative border-t border-cyan-500/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Listo para <span className="text-gradient">transformar</span> tu negocio?
          </h2>
          <p className="text-xl mb-8 text-white/60 max-w-2xl mx-auto">
            No esperes más. Solicita tu presupuesto personalizado y comienza el viaje hacia la transformación digital.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Link href="/presupuestos/restaurantes" className="btn-primary">
              <span>Para Restaurantes</span>
            </Link>
            <Link href="/presupuestos/consultoria" className="btn-secondary">
              Para Empresas
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}