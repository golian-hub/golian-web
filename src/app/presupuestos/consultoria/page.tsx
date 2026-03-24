import ConsultingForm from "@/components/ConsultingForm";
import Link from "next/link";

export default function ConsultoriaPage() {
  const services = [
    { icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z", title: "Análisis de Procesos", description: "Evaluación completa de tus procesos actuales para identificar oportunidades de mejora" },
    { icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z", title: "Diseño de Soluciones", description: "Creación de estrategias personalizadas de automatización adaptadas a tu sector" },
    { icon: "M13 10V3L4 14h7v7l9-11h-7z", title: "Implementación", description: "Desarrollo e implementación de soluciones con soporte continuo" }
  ];

  const sectors = [
    { icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", name: "Manufactura" },
    { icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z", name: "Retail" },
    { icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z", name: "Salud" },
    { icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4", name: "Logística" }
  ];

  const benefits = [
    { title: "Reducción de Costos", description: "Hasta un 40% de ahorro en procesos operativos" },
    { title: "Mayor Eficiencia", description: "Procesos más rápidos y confiables" },
    { title: "Menos Errores", description: "Eliminación de errores humanos" },
    { title: "Escalabilidad", description: "Soluciones que crecen con tu negocio" }
  ];

  const badges = ["Automatización", "Análisis de Datos", "Optimización"];

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/15 via-transparent to-pink-500/15"></div>
        <div className="absolute inset-0 grid-pattern"></div>
        
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-pink-500/20 rounded-full blur-[100px]"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-purple-500/20">
            <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
            <span className="text-purple-400 text-sm font-medium">Consultoría Empresarial</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6">
            Automatiza tu <span className="text-gradient">Empresa</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/60 max-w-3xl mx-auto">
            Soluciones de consultoría especializada en automatización de procesos.
            <span className="text-purple-400"> Optimiza tu negocio con tecnologías modernas y eficientes.</span>
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            {badges.map((badge, index) => (
              <span key={index} className="glass px-5 py-2 rounded-full text-sm font-medium text-white/80 border border-white/10">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="absolute inset-0 dots-pattern opacity-20"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="text-purple-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Servicios</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient">Consultoría de Automatización</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative glass rounded-2xl p-6 border border-white/5 group-hover:border-purple-500/30 transition-all duration-300 card-hover text-center">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 inline-block mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
                  <p className="text-white/50">{service.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="glass rounded-3xl p-8 border border-white/5 mb-16">
            <h3 className="text-2xl font-bold text-center mb-8">
              <span className="text-gradient">Sectores que Atendemos</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {sectors.map((sector, index) => (
                <div key={index} className="text-center group">
                  <div className="p-4 rounded-2xl bg-white/5 inline-block mb-3 group-hover:bg-purple-500/20 transition-colors duration-300">
                    <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sector.icon} />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-white">{sector.name}</h4>
                </div>
              ))}
            </div>
          </div>

          <div className="glass rounded-3xl p-8 border border-white/5">
            <h3 className="text-2xl font-bold text-center mb-8">
              <span className="text-gradient">Beneficios de la Automatización</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex-shrink-0">
                    <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">{benefit.title}</h4>
                    <p className="text-white/50 text-sm">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-pink-500/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-purple-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Contacto</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Solicita tu <span className="text-gradient">Presupuesto</span>
              </h2>
              <p className="text-xl text-white/60">
                Completa el formulario y recibe una consultoría gratuita para automatizar tus procesos
              </p>
            </div>

            <div className="glass rounded-3xl p-8 border border-white/5">
              <ConsultingForm />
            </div>

            <div className="text-center mt-8">
              <p className="text-white/50 mb-4">
                ¿Prefieres hablar directamente con nosotros?
              </p>
              <Link href="/" className="btn-secondary">
                <span className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Volver al Inicio
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
