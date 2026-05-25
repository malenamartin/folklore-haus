import Image from 'next/image'

// NOTE: logo files have mismatched names vs content — mapped by actual visual content
const campanias = [
  // Row 1
  { img: '/folklore/camp-2.png', caption: 'Doná tu ex',             logo: '/folklore/logos/logo-banza.png',     logoAlt: 'calm' },      // logo-banza.png = calm logo
  { img: '/folklore/camp-3.png', caption: 'Eliges estar bien',      logo: '/folklore/logos/logo-malcriado.png', logoAlt: 'Choiz' },     // logo-malcriado.png = Choiz logo
  { img: '/folklore/camp-1.png', caption: 'Dale directo al frasco', logo: '/folklore/logos/logo-calm.png',      logoAlt: 'Malcriado' }, // logo-calm.png = Malcriado logo
  // Row 2
  { img: '/folklore/camp-6.png', caption: 'Nuevos Sabores',         logo: '/folklore/logos/crudda.png',        logoAlt: 'CRUDDA' },    // crudda.png = CRUDDA logo
  { img: '/folklore/camp-4.png', caption: 'Todos pueden invertir',  logo: '/folklore/logos/logo-fardo.png',     logoAlt: 'Banza' },     // logo-fardo.png = Banza logo
  { img: '/folklore/camp-5.png', caption: 'Sponsors Cabuleros',     logo: '/folklore/logos/logo-choiz.png',     logoAlt: 'fardo' },     // logo-choiz.png = fardo logo
]

export default function CampanasSection() {
  return (
    <section id="campanias" className="bg-[#F3E8D2] py-14 sm:py-16 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}
        <div className="flex items-end justify-between mb-6 sm:mb-8 lg:mb-10">
          <h2
            className="text-[#141414] leading-none"
            style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontFamily: 'RealHeadPro, Arial, sans-serif',
              fontWeight: 900,
              letterSpacing: '-0.01em',
            }}
          >
            CAMPAÑAS
          </h2>
          <a
            href="#"
            className="text-[#141414]/40 hover:text-[#141414] text-sm transition-colors duration-200"
            style={{ fontFamily: 'RealHeadPro, Arial, sans-serif', fontWeight: 500 }}
          >
            Ver todas →
          </a>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {campanias.map(({ img, caption, logo, logoAlt }, i) => (
            <div
              key={i}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: '4/3' }}
            >
              {/* Campaign image */}
              <Image
                src={img}
                alt={caption}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                sizes="(max-width: 640px) 50vw, 33vw"
              />

              {/* Bottom bar — cream bg, sits inside the rounded card */}
              <div
                className="absolute bottom-0 left-0 right-0 flex items-center px-3.5 sm:px-5"
                style={{ background: '#F3E8D2', borderTop: '1px solid rgba(20,20,20,0.10)', height: '44px' }}
              >
                {/* Campaign name */}
                <span
                  className="text-[#141414] text-[11px] sm:text-sm font-semibold truncate flex-1 min-w-0"
                  style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}
                >
                  {caption}
                </span>

                {/* Vertical divider */}
                <div className="shrink-0 w-px h-5 mx-3 sm:mx-4" style={{ background: 'rgba(20,20,20,0.18)' }} />

                {/* Brand logo */}
                <div className="relative shrink-0 h-5 sm:h-[22px] w-14 sm:w-20">
                  <Image
                    src={logo}
                    alt={logoAlt}
                    fill
                    className="object-contain object-right"
                    sizes="80px"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
