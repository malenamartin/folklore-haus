'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Work', href: '#work' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#141414] shadow-lg'
          : 'bg-transparent pointer-events-none'
      }`}
    >
      <div className={`max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[60px] flex items-center justify-between transition-opacity duration-300 ${scrolled ? 'opacity-100 pointer-events-auto' : 'opacity-0'}`}>
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-0 leading-none">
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
          <sup className="text-[#F3E8D2] text-[10px] ml-0.5 mt-1">®</sup>
        </Link>

        {/* Nav desktop */}
        <nav className="hidden lg:flex items-center gap-10">
          {navLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="text-[#F3E8D2]/60 hover:text-[#F3E8D2] text-sm transition-colors duration-200"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* CTA button */}
        <div className="hidden lg:block">
          <Link
            href="#contacto"
            className="flex items-center gap-2 bg-[#F75200] text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-[#E04800] transition-colors duration-200"
          >
            Entrar
            <svg viewBox="0 0 16 16" fill="none" className="w-3 h-3">
              <path d="M3 8H13M13 8L8.5 3.5M13 8L8.5 12.5" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </Link>
        </div>

        {/* Mobile burger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <span className={`block w-5 h-0.5 bg-[#F3E8D2] transition-transform duration-200 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-[#F3E8D2] transition-opacity duration-200 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-[#F3E8D2] transition-transform duration-200 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {open && scrolled && (
        <div className="lg:hidden bg-[#141414] border-t border-white/10 px-4 sm:px-6 pb-6">
          <nav className="flex flex-col gap-5 pt-5">
            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-[#F3E8D2] text-base"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            ))}
            <Link
              href="#contacto"
              className="self-start flex items-center gap-2 bg-[#F75200] text-white text-sm font-medium px-5 py-2 rounded-full"
              onClick={() => setOpen(false)}
            >
              Entrar →
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
