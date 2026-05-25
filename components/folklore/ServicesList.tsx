const services = [
  { num: '01', label: 'Estrategia de Marketing 360' },
  { num: '02', label: 'Lanzamiento de Marca y Producto' },
  { num: '03', label: 'Identidad & Branding' },
  { num: '04', label: 'Comunicación y prensa' },
  { num: '05', label: 'Intervenciones Creativas & Comunidad' },
]

export default function ServicesList() {
  return (
    <section id="servicios" className="bg-[#1a1a1a] relative overflow-hidden py-16 sm:py-20 lg:py-28">

      {/* Background heading — sits behind the cards */}
      <div
        className="absolute inset-x-0 top-0 pointer-events-none select-none px-4 sm:px-6 lg:px-10 pt-10 sm:pt-14 lg:pt-20"
        style={{ zIndex: 0 }}
      >
        <h2
          className="leading-none whitespace-nowrap"
          style={{
            fontSize: 'clamp(56px, 11vw, 150px)',
            fontFamily: 'RealHeadPro, Arial, sans-serif',
            fontWeight: 900,
            color: 'rgba(243,232,210,0.15)',
          }}
        >
          Lo hacemos{' '}
          <em
            className="not-italic"
            style={{
              fontFamily: 'SuperiorTitle, Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 900,
              color: 'rgba(247,82,0,0.30)',
            }}
          >
            distinto
          </em>
        </h2>
      </div>

      {/* Marquee cards — z-index above heading */}
      <div
        className="relative overflow-hidden mt-10 sm:mt-16 lg:mt-24"
        style={{ zIndex: 1 }}
      >
        <div className="flex gap-3 sm:gap-4 animate-marquee-services">
          {[...services, ...services].map(({ num, label }, i) => (
            <a
              key={i}
              href="#"
              className="group flex-none w-[78vw] sm:w-[48vw] lg:w-[30vw] max-w-[520px] flex items-center gap-4 sm:gap-6 rounded-xl sm:rounded-2xl px-5 py-5 sm:px-7 sm:py-6 lg:px-8 lg:py-7 transition-all duration-300 cursor-pointer hover:border-[#F75200]/40"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.10)',
              }}
            >
              {/* Number */}
              <span
                className="shrink-0 font-bold text-sm sm:text-base"
                style={{
                  fontFamily: 'RealHeadPro, Arial, sans-serif',
                  color: 'rgba(243,232,210,0.45)',
                }}
              >
                [{num}]
              </span>

              {/* Label */}
              <span
                className="flex-1 text-[#F3E8D2] font-bold leading-snug"
                style={{
                  fontFamily: 'RealHeadPro, Arial, sans-serif',
                  fontWeight: 700,
                  fontSize: 'clamp(16px, 1.6vw, 22px)',
                }}
              >
                {label}
              </span>

              {/* Arrow ↘ */}
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 text-[#F75200] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform duration-200"
              >
                <path d="M4 4H16M16 4V16M16 4L4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
          ))}
        </div>
      </div>

    </section>
  )
}
