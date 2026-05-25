import Image from 'next/image'

const logos = [
  { src: '/folklore/logos/logo-banza.png', alt: 'Banza', w: 99 },
  { src: '/folklore/logos/logo-crudda.png', alt: 'CRUDDA', w: 73 },
  { src: '/folklore/logos/logo-calm.png', alt: 'calm', w: 120 },
  { src: '/folklore/logos/logo-malcriado.png', alt: 'Malcriado.', w: 109 },
  { src: '/folklore/logos/logo-choiz.png', alt: 'Choiz', w: 116 },
  { src: '/folklore/logos/logo-fardo.png', alt: 'fardo', w: 142 },
]

export default function ClientTicker() {
  const tripled = [...logos, ...logos, ...logos]

  return (
    <section className="bg-[#F3E8D2] py-5 overflow-hidden border-y border-[#141414]/10">
      <div className="flex animate-marquee whitespace-nowrap items-center">
        {tripled.map((logo, i) => (
          <div key={i} className="inline-flex items-center mx-10 shrink-0">
            <Image
              src={logo.src}
              alt={logo.alt}
              height={32}
              width={logo.w}
              className="h-8 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-200"
            />
          </div>
        ))}
      </div>
    </section>
  )
}
