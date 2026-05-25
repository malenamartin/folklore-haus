const services = [
  'Estrategia de Marketing 360°',
  'Branding',
  'Marketing integral',
  'Comunicación y prensa',
  'Estrategia',
]

export default function ServicesCards() {
  return (
    <section id="servicios" className="bg-[#F3E8D2] py-20 lg:py-28">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-[60px]">
        {/* Heading */}
        <h2
          className="text-[#141414] font-black text-center leading-none mb-16"
          style={{ fontSize: 'clamp(40px, 6vw, 65px)', lineHeight: 0.92 }}
        >
          Te lo hacemos{' '}
          <em
            className="text-[#141414] not-italic"
            style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}
          >
            distinto
          </em>
        </h2>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <div
              key={i}
              className="bg-[#F75200] rounded-2xl px-8 py-8 flex items-end justify-between group cursor-pointer transition-transform duration-300 hover:-translate-y-1"
              style={{ boxShadow: '5px 5px 7px rgba(0,0,0,0.09)' }}
            >
              <span
                className="text-black font-medium leading-tight max-w-[70%]"
                style={{
                  fontSize: 'clamp(18px, 1.8vw, 32px)',
                  fontFamily: 'Georgia, serif',
                  fontStyle: 'italic',
                }}
              >
                {service}
              </span>
              {/* Arrow icon */}
              <div className="flex-shrink-0 w-5 h-5 relative opacity-70 group-hover:opacity-100 transition-opacity">
                <svg viewBox="0 0 21 14" fill="none" className="w-full h-full">
                  <path d="M0 7H20M20 7L14 1M20 7L14 13" stroke="black" strokeWidth="1.5"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
