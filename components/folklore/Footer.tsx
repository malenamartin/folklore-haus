import Link from 'next/link'

const navLinks = [
  { label: 'Home',      href: '#' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Folklore',  href: '#' },
  { label: 'Work',      href: '#work' },
  { label: 'Blog',      href: '#blog' },
  { label: 'Contact',   href: '#contacto' },
]

const socials = [
  {
    label: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>
      </svg>
    ),
  },
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <rect x="2" y="9" width="4" height="13" rx="1" stroke="currentColor" strokeWidth="1.5"/>
        <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.5"/>
      </svg>
    ),
  },
  {
    label: 'WhatsApp',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4">
        <path d="M20.52 3.48A11.93 11.93 0 0012 0C5.37 0 0 5.37 0 12c0 2.11.55 4.16 1.6 5.97L0 24l6.18-1.62A11.93 11.93 0 0012 24c6.63 0 12-5.37 12-12 0-3.21-1.25-6.23-3.48-8.52z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8.5 9c.28-.7.9-1.2 1.5-1.2.6 0 1 .4 1.2.9l.8 2-.9.9s.4 1.1 1.2 1.9c.8.8 1.9 1.2 1.9 1.2l.9-.9 2 .8c.5.2.9.6.9 1.2 0 .6-.5 1.22-1.2 1.5C15.5 17.5 11 16.5 9 14.5S6.5 8.5 8.5 9z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#141414]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8">

        {/* Top row: logo + nav + email */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-7">

          {/* Logo */}
          <Link href="/" className="flex items-baseline gap-0 leading-none shrink-0">
            <span
              className="text-[#F3E8D2] text-xl"
              style={{ fontFamily: 'RealHeadPro, Arial, sans-serif', fontWeight: 700 }}
            >
              Folklore
            </span>
            <em
              className="text-[#F3E8D2] not-italic"
              style={{ fontFamily: 'FilmotypeLaSalle, Georgia, cursive', fontStyle: 'normal', fontWeight: 400, fontSize: '1.5rem' }}
            >
              haus
            </em>
            <sup className="text-[#F3E8D2] text-[10px] ml-0.5">®</sup>
          </Link>

          {/* Nav */}
          <nav className="flex flex-wrap gap-6 lg:gap-8">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-[#F3E8D2]/40 hover:text-[#F3E8D2] text-sm transition-colors duration-200"
                style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Email */}
          <a
            href="mailto:info@somosfolklore.com"
            className="text-[#F3E8D2] text-sm font-medium hover:text-[#F75200] transition-colors duration-200"
            style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}
          >
            info@somosfolklore.com
          </a>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#F3E8D2]/10 mb-7" />

        {/* Bottom row: tagline + socials */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <em
            className="text-[#F3E8D2]/40 text-sm not-italic"
            style={{ fontFamily: 'SuperiorTitle, Georgia, serif', fontStyle: 'italic', fontWeight: 700 }}
          >
            | Cambiamos la norma
          </em>

          {/* Social icons */}
          <div className="flex items-center gap-2.5">
            {socials.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-full border border-[#F3E8D2]/15 flex items-center justify-center text-[#F3E8D2]/40 hover:text-[#F3E8D2] hover:border-[#F3E8D2]/30 transition-colors duration-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  )
}
