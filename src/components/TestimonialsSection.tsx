export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "María García",
      role: "Propietaria de Restaurante El Buen Sabor",
      content: "Golian transformó completamente nuestro sistema de pedidos. Ahora nuestros clientes pueden ordenar desde casa y la cocina recibe las órdenes automáticamente. ¡Un cambio revolucionario!",
      rating: 5,
      gradient: "from-cyan-400 to-blue-500"
    },
    {
      name: "Carlos Rodríguez",
      role: "Gerente de Fábrica TechSolutions",
      content: "La consultoría de automatización de Golian nos ayudó a reducir tiempos de producción en un 40%. Sus soluciones personalizadas se adaptaron perfectamente a nuestros procesos.",
      rating: 5,
      gradient: "from-purple-400 to-pink-500"
    },
    {
      name: "Ana López",
      role: "Dueña de Tienda Online ModaExpress",
      content: "Excelente trabajo en la automatización de nuestro inventario. Ahora tenemos un control preciso de stock y pedidos. El soporte técnico es excepcional.",
      rating: 5,
      gradient: "from-cyan-400 to-purple-500"
    }
  ];

  return (
    <section className="py-24 relative overflow-hidden border-t border-cyan-500/20">
      <div className="absolute inset-0 dots-pattern opacity-20"></div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-full blur-[200px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Testimonios</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Lo que dicen nuestros clientes</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${testimonial.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>
              
              <div className="relative h-full glass rounded-3xl p-8 border border-white/5 group-hover:border-white/20 transition-all duration-500 flex flex-col">
                <div className="flex mb-6 gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg 
                      key={i} 
                      className="w-5 h-5 text-amber-400 fill-current drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" 
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>

                <blockquote className="text-white/70 mb-8 italic leading-relaxed flex-grow">
                  &ldquo;{testimonial.content}&rdquo;
                </blockquote>

                <div className="border-t border-white/10 pt-6 mt-auto">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${testimonial.gradient} flex items-center justify-center text-white font-bold text-lg`}>
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{testimonial.name}</div>
                      <div className="text-sm text-white/50">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-lg text-white/60 mb-6">
            ¿Quieres ser el próximo en transformar tu negocio?
          </p>
          <a href="/presupuestos" className="btn-primary text-lg">
            <span>Solicitar Presupuesto</span>
          </a>
        </div>
      </div>
    </section>
  );
}