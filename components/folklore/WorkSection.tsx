import Image from 'next/image'

const projects = [
  { img: '/folklore/work-1.png', label: 'Dirección Estratégica' },
  { img: '/folklore/work-2.png', label: 'Creatividad Cultural' },
  { img: '/folklore/work-3.png', label: 'IA Aplicada' },
]

export default function WorkSection() {
  return (
    <section id="work" className="bg-[#F3E8D2] py-0">
      <div className="grid grid-cols-1 sm:grid-cols-3">
        {projects.map(({ img, label }, i) => (
          <div
            key={i}
            className="group relative overflow-hidden cursor-pointer"
            style={{ aspectRatio: '458 / 726' }}
          >
            <Image
              src={img}
              alt={label}
              fill
              className="object-cover transition-all duration-500 ease-in-out group-hover:grayscale group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, 33vw"
            />
            {/* Subtle bottom shadow so baked-in text stays legible */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          </div>
        ))}
      </div>
    </section>
  )
}
