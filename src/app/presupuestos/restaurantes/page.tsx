import RestaurantForm from "@/components/RestaurantForm";
import Link from "next/link";

export default function RestaurantesPage() {
  const features = [
    { icon: "M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z", title: "Pedidos Online", description: "Sistema intuitivo para que tus clientes hagan pedidos desde cualquier dispositivo" },
    { icon: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z", title: "Pagos Integrados", description: "Integración completa con Stripe para procesar pagos de forma segura" },
    { icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4", title: "Gestión de Cocina", description: "Envío automático de pedidos a impresoras y pantallas de cocina" },
    { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z", title: "Gestión de Reparto", description: "Sistema completo de gestión de entregas y repartidores" },
    { icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z", title: "Ubicación en Tiempo Real", description: "Seguimiento GPS de pedidos y ubicación de repartidores" },
    { icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z", title: "Seguimiento de Pedidos", description: "Panel de control en tiempo real para clientes y restaurante" }
  ];

  const benefits = [
    { title: "Aumento de Ventas", description: "Hasta un 30% más de pedidos con canal online" },
    { title: "Reducción de Errores", description: "Pedidos digitalizados eliminan confusiones" },
    { title: "Mejor Experiencia", description: "Clientes satisfechos regresan más" },
    { title: "Análisis de Datos", description: "Reportes detallados de ventas y pedidos" }
  ];

  const badges = ["Pedidos 24/7", "Pagos Seguros", "Multiplataforma"];

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial opacity-60"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/15 via-transparent to-blue-500/15"></div>
        <div className="absolute inset-0 grid-pattern"></div>
        
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/20 rounded-full blur-[100px]"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-cyan-400 text-sm font-medium">Soluciones para Restaurantes</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6">
            Digitaliza tu <span className="text-gradient">Restaurante</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/60 max-w-3xl mx-auto">
            Apps web modernas para pedidos online, integración con Stripe y envío automático a cocina.
            <span className="text-cyan-400"> Aumenta tus ventas y mejora la experiencia de tus clientes.</span>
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
            <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Características</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              ¿Por qué elegir <span className="text-gradient">nuestras soluciones</span>?
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative glass rounded-2xl p-6 border border-white/5 group-hover:border-cyan-500/30 transition-all duration-300 card-hover">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 inline-block mb-4 group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-white/50">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="glass rounded-3xl p-8 border border-white/5">
            <h3 className="text-2xl font-bold text-center mb-8">
              <span className="text-gradient">Beneficios para tu Restaurante</span>
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors duration-300">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex-shrink-0">
                    <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-blue-500/5"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Contacto</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Solicita tu <span className="text-gradient">Presupuesto</span>
              </h2>
              <p className="text-xl text-white/60">
                Completa el formulario y recibe un presupuesto personalizado para digitalizar tu restaurante
              </p>
            </div>

            <div className="glass rounded-3xl p-8 border border-white/5">
              <RestaurantForm />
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
