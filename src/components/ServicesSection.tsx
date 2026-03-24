export default function ServicesSection() {
  const services = [
    {
      title: "Desarrollo para Restaurantes",
      icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
      items: [
        "Aplicaciones web para pedidos online",
        "Integración con pasarelas de pago (Stripe)",
        "Envío de órdenes a cocina (impresora/pantalla)",
        "Sistema de gestión de pedidos para llevar/recoger"
      ],
      gradient: "from-cyan-500 to-blue-500",
      link: "/presupuestos/restaurantes"
    },
    {
      title: "Consultoría de Automatización",
      icon: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
      items: [
        "Análisis de procesos tediosos",
        "Diseño de soluciones de automatización",
        "Implementación de sistemas personalizados",
        "Optimización para fábricas, tiendas y empresas"
      ],
      gradient: "from-purple-500 to-pink-500",
      link: "/presupuestos/consultoria"
    }
  ];

  return (
    <section id="servicios" className="py-24 relative overflow-hidden border-t border-cyan-500/20">
      <div className="absolute inset-0 grid-pattern"></div>
      
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[150px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Lo que hacemos</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Nuestros Servicios</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => (
            <a 
              key={index}
              href={service.link}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${service.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              <div className="relative h-full glass rounded-3xl p-8 border border-white/5 group-hover:border-white/20 transition-all duration-500 card-hover">
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-4 rounded-2xl bg-gradient-to-br ${service.gradient} bg-opacity-20`}>
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={service.icon} />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-gradient transition-all duration-300">
                      {service.title}
                    </h3>
                    <div className={`h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${service.gradient} transition-all duration-500`}></div>
                  </div>
                </div>

                <ul className="space-y-4">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3 group/item">
                      <div className={`mt-1.5 w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient} flex-shrink-0 group-hover/item:scale-125 transition-transform duration-300`}></div>
                      <span className="text-white/70 group-hover:text-white/90 transition-colors duration-300">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex items-center gap-2 text-white/40 group-hover:text-cyan-400 transition-colors duration-300">
                  <span className="text-sm font-medium">Más información</span>
                  <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-white/50 mb-6">¿No encuentras lo que buscas?</p>
          <a href="/presupuestos" className="btn-primary">
            <span>Solicitar Presupuesto Personalizado</span>
          </a>
        </div>
      </div>
    </section>
  );
}