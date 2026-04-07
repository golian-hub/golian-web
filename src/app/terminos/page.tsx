import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Términos de Servicio | Golian',
  description: 'Términos y condiciones de servicio de Golian',
};

export default function TerminosPage() {
  const sections = [
    {
      title: "1. Aceptación de los términos",
      content: "Al acceder y utilizar los servicios de Golian, aceptas estar sujeto a estos términos y condiciones. Si no estás de acuerdo con alguna parte de estos términos, no podrás acceder a nuestros servicios."
    },
    {
      title: "2. Servicios ofrecidos",
      content: "Golian ofrece los siguientes servicios:",
      list: [
        "Desarrollo de aplicaciones web para restaurantes",
        "Integración con pasarelas de pago (Stripe)",
        "Sistemas de gestión de pedidos",
        "Consultoría de automatización de procesos",
        "Desarrollo de soluciones personalizadas"
      ]
    },
    {
      title: "3. Propiedad intelectual",
      content: "Todo el contenido, características y funcionalidad de nuestros servicios, incluyendo pero no limitado a texto, gráficos, logotipos, iconos, imágenes y software, son propiedad de Golian o sus licenciantes y están protegidos por leyes de propiedad intelectual."
    },
    {
      title: "4. Uso aceptable",
      content: "Al utilizar nuestros servicios, te comprometes a:",
      list: [
        "Proporcionar información veraz y actualizada",
        "No utilizar los servicios para actividades ilegales",
        "Respetar los derechos de propiedad intelectual",
        "No interferir con la seguridad de nuestros sistemas"
      ]
    },
    {
      title: "5. Limitación de responsabilidad",
      content: "Golian no será responsable por daños indirectos, incidentales, especiales o consecuentes que resulten del uso o la imposibilidad de usar nuestros servicios."
    },
    {
      title: "6. Precios y pagos",
      content: "Los precios de nuestros servicios serán comunicados en el presupuesto personalizado. Los pagos deberán realizarse según los términos acordados en cada proyecto."
    },
    {
      title: "7. Terminación",
      content: "Podemos terminar o suspender tu acceso a nuestros servicios inmediatamente, sin previo aviso, por cualquier motivo, incluyendo el incumplimiento de estos términos."
    },
    {
      title: "8. Ley aplicable",
      content: "Estos términos se regirán e interpretarán de acuerdo con las leyes de España. Cualquier disputa será resuelta en los tribunales competentes de Sevilla."
    },
    {
      title: "9. Modificaciones",
      content: "Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24">
      <div className="absolute inset-0 grid-pattern opacity-30"></div>
      
      <div className="container mx-auto px-4 py-16 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Términos de Servicio</span>
          </h1>
          <p className="text-white/50 text-sm">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="glass rounded-2xl p-6 border border-white/5">
              <h2 className="text-xl font-semibold text-white mb-4">{section.title}</h2>
              <p className="text-white/60 mb-4">{section.content}</p>
              {section.list && (
                <ul className="space-y-2">
                  {section.list.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 mt-2 flex-shrink-0"></div>
                      <span className="text-white/60">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          <div className="glass rounded-2xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold text-white mb-4">10. Contacto</h2>
            <p className="text-white/60 mb-4">Si tienes preguntas sobre estos términos, puedes contactarnos en:</p>
            <div className="bg-white/5 rounded-xl p-4 space-y-2">
              <p className="text-white/80"><span className="text-cyan-400 font-medium">Email:</span> goliancompany@gmail.com</p>
              <p className="text-white/80"><span className="text-cyan-400 font-medium">Dirección:</span> Sevilla, España</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="btn-primary">
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Volver al inicio
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
