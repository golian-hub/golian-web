'use client';

import LogoWithAnimatedMask from './LogoWithAnimatedMask';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="relative z-10 container mx-auto px-4 text-center pt-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 flex justify-center items-center overflow-visible">
             <LogoWithAnimatedMask
               src="/assets/logo-golian.png"
               alt="Golian logo"
               width={600}
               height={200}
               className="w-full max-w-2xl drop-shadow-[0_0_30px_rgba(0,212,255,0.3)]"
               animate={true}
             />
           </div>

          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-cyan-500/20">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
            <span className="text-cyan-400 text-sm font-medium">Transformación Digital</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight">
            <span className="text-2xl md:text-4xl font-light text-white/80">
              Soluciones Digitales para tu Negocio
            </span>
          </h1>

          <p className="text-lg md:text-xl mb-12 text-white/60 leading-relaxed max-w-3xl mx-auto">
            Especialistas en aplicaciones web multiplataforma para restaurantes y consultoría de automatizaciones para empresas.
            <span className="text-cyan-400"> Transformamos tus procesos en soluciones digitales eficientes.</span>
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
            <a href="/presupuestos" className="btn-primary text-lg group">
              <span className="flex items-center gap-2">
                Solicitar Presupuesto
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </a>
            <a href="#servicios" className="btn-secondary text-lg">
              Nuestros Servicios
            </a>
          </div>

          <div className="mt-16 flex justify-center gap-8 text-white/40">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm">Sin compromisos</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm">Respuesta rápida</span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}