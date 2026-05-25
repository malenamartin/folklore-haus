import Link from 'next/link'
import Image from 'next/image'

// Each illustration: position, size, animation params
const illustrations = [
  {
    src: '/folklore/ilustraciones/Group 117 (1).png',
    width: 80, height: 96,
    style: { left: '1%', top: '38%' },
    anim: { name: 'float-b', duration: '5.2s', delay: '0s' },
  },
  {
    src: '/folklore/ilustraciones/Group 116.png',
    width: 110, height: 130,
    style: { right: '38%', top: '4%' },
    anim: { name: 'float-a', duration: '6s', delay: '0.8s' },
  },
  {
    src: '/folklore/ilustraciones/Vector (4).png',
    width: 100, height: 100,
    style: { right: '30%', top: '30%' },
    anim: { name: 'float-c', duration: '4s', delay: '0.3s' },
  },
  {
    src: '/folklore/ilustraciones/Group (1).png',
    width: 110, height: 96,
    style: { right: '2%', top: '4%' },
    anim: { name: 'float-a', duration: '5.6s', delay: '1.2s' },
  },
  {
    src: '/folklore/ilustraciones/Vector (3).png',
    width: 110, height: 110,
    style: { right: '2%', top: '42%' },
    anim: { name: 'float-b', duration: '6.4s', delay: '0.5s' },
  },
  {
    src: '/folklore/ilustraciones/Vector (1).png',
    width: 96, height: 84,
    style: { right: '28%', bottom: '8%' },
    anim: { name: 'float-c', duration: '5s', delay: '1.8s' },
  },
]

export default function AboutSection() {
  return (
    <section id="nosotros" className="bg-[#141414] py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative">

        {/* Scattered illustrations — desktop only */}
        <div className="hidden lg:block pointer-events-none select-none">
          {illustrations.map(({ src, width, height, style, anim }, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                ...style,
                animation: `${anim.name} ${anim.duration} ease-in-out ${anim.delay} infinite`,
              }}
            >
              <Image src={src} alt="" width={width} height={height} className="opacity-80" />
            </div>
          ))}
        </div>

        {/* Headline */}
        <h2
          className="text-[#F3E8D2] leading-none"
          style={{ fontSize: 'clamp(44px, 7.5vw, 100px)', lineHeight: 1.0, fontFamily: 'RealHeadPro, Arial, sans-serif', fontWeight: 900 }}
        >
          Somos un
          <br />
          equipo{' '}
          <em
            className="not-italic"
            style={{ fontFamily: 'SuperiorTitle, Georgia, serif', fontStyle: 'italic', fontWeight: 900 }}
          >
            estratégico
          </em>
          <br />
          <em
            className="not-italic"
            style={{ fontFamily: 'SuperiorTitle, Georgia, serif', fontStyle: 'italic', fontWeight: 900 }}
          >
            y creativo
          </em>
        </h2>

        {/* CTA */}
        <div className="mt-8 sm:mt-10 lg:mt-14">
          <Link
            href="#contacto"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full transition-all duration-200 border border-white/15 hover:border-white/30"
            style={{ background: 'rgba(243,232,210,0.08)' }}
          >
            <span className="text-[#F3E8D2] font-bold text-base">
              Lanzamiento de marca
            </span>
            <span className="w-5 h-5 rounded-full bg-[#F75200] flex items-center justify-center shrink-0">
              <svg viewBox="0 0 10 10" fill="none" className="w-2.5 h-2.5">
                <path d="M2 5H8M8 5L5.5 2.5M8 5L5.5 7.5" stroke="#141414" strokeWidth="1.2"/>
              </svg>
            </span>
          </Link>
        </div>

      </div>
    </section>
  )
}
