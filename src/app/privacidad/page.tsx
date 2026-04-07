import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Política de Privacidad | Golian',
  description: 'Política de privacidad de Golian - Desarrollo web para empresas',
};

export default function PrivacidadPage() {
  const sections = [
    {
      title: "1. Información que recopilamos",
      content: "En Golian, recopilamos información personal que nos proporcionas directamente cuando:",
      list: [
        "Solicitas un presupuesto a través de nuestros formularios",
        "Te contactas con nosotros para consultas",
        "Te registras en nuestros servicios"
      ],
      extra: "Esta información puede incluir: nombre, dirección de correo electrónico, número de teléfono, nombre de la empresa y detalles específicos de tu proyecto."
    },
    {
      title: "2. Cómo utilizamos tu información",
      content: "Utilizamos la información recopilada para:",
      list: [
        "Proporcionar los servicios solicitados",
        "Comunicarnos contigo sobre tu proyecto",
        "Mejorar nuestros servicios y sitio web",
        "Cumplir con obligaciones legales"
      ]
    },
    {
      title: "3. Protección de datos",
      content: "Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger tu información personal contra pérdida, uso indebido, acceso no autorizado, divulgación, alteración o destrucción."
    },
    {
      title: "4. Compartir información",
      content: "No vendemos, alquilamos ni compartimos tu información personal con terceros, excepto cuando sea necesario para proporcionar nuestros servicios o cuando lo exija la ley."
    },
    {
      title: "5. Tus derechos",
      content: "Tienes derecho a:",
      list: [
        "Acceder a tu información personal",
        "Rectificar datos inexactos",
        "Solicitar la eliminación de tus datos",
        "Oponerte al procesamiento de tus datos",
        "Solicitar la portabilidad de tus datos"
      ]
    },
    {
      title: "6. Cookies",
      content: "Utilizamos cookies para mejorar tu experiencia en nuestro sitio web. Puedes controlar el uso de cookies a través de la configuración de tu navegador."
    },
    {
      title: "7. Cambios en la política",
      content: "Podemos actualizar esta política de privacidad ocasionalmente. Te notificaremos sobre cambios significativos publicando la nueva política en nuestro sitio web."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24">
      <div className="absolute inset-0 grid-pattern opacity-30"></div>
      
      <div className="container mx-auto px-4 py-16 max-w-4xl relative z-10">
        <div className="text-center mb-12">
          <span className="text-purple-400 text-sm font-semibold tracking-wider uppercase mb-4 block">Legal</span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">Política de Privacidad</span>
          </h1>
          <p className="text-white/50 text-sm">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="glass rounded-2xl p-6 border border-white/5">
              <h2 className="text-xl font-semibold text-white mb-4">{section.title}</h2>
              <p className="text-white/60 mb-4">{section.content}</p>
              {section.list && (
                <ul className="space-y-2 mb-4">
                  {section.list.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-pink-500 mt-2 flex-shrink-0"></div>
                      <span className="text-white/60">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.extra && (
                <p className="text-white/60">{section.extra}</p>
              )}
            </div>
          ))}

          <div className="glass rounded-2xl p-6 border border-white/5">
            <h2 className="text-xl font-semibold text-white mb-4">8. Contacto</h2>
            <p className="text-white/60 mb-4">Si tienes preguntas sobre esta política de privacidad, puedes contactarnos en:</p>
            <div className="bg-white/5 rounded-xl p-4 space-y-2">
              <p className="text-white/80"><span className="text-purple-400 font-medium">Email:</span> goliancompany@gmail.com</p>
              <p className="text-white/80"><span className="text-purple-400 font-medium">Dirección:</span> Sevilla, España</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link href="/" className="btn-secondary">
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
