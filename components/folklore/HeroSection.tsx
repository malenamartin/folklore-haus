'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

const pillLinks = ['Folklore', 'Servicios', 'Work', 'Blog', 'Contacto']

const videos = [
  '/folklore/hero.mp4',
  '/folklore/hf_20260311_215601_5b4cef03-3171-4e3f-8d0c-36c4b260f4e1 (1).mp4',
  '/folklore/hf_20260311_221610_1cada7ea-ae49-445b-9a46-07c8e2d4b1ae (1).mp4',
  '/folklore/hf_20260311_222953_e19d737a-0c92-47a1-bd0b-7b89f3d141bc (1).mp4',
]

export default function HeroSection() {
  const [activeIdx, setActiveIdx] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx(i => (i + 1) % videos.length)
    }, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
    >
      {/* Video backgrounds — all preloaded, crossfade via opacity */}
      {videos.map((src, i) => (
        <video
          key={src}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[1500ms] ease-in-out"
          style={{ objectPosition: 'center top', opacity: i === activeIdx ? 1 : 0 }}
        >
          <source src={src} type="video/mp4" />
        </video>
      ))}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/15 to-transparent" />

      {/* Glass pill nav — centered at top, true glass */}
      <div className="absolute top-5 left-0 right-0 flex justify-center z-10 px-3">
        <nav
          className="flex items-center backdrop-blur-md rounded-full px-1 py-1"
          style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.22)' }}
        >
          {pillLinks.map((link, i) => (
            <span key={link} className="flex items-center">
              <a
                href={`#${link.toLowerCase()}`}
                className="text-[#F3E8D2]/85 hover:text-[#F3E8D2] text-[10px] sm:text-[11px] lg:text-sm px-2 sm:px-3 lg:px-4 py-1.5 rounded-full hover:bg-white/10 transition-all duration-200 whitespace-nowrap"
              >
                {link}
              </a>
              {i < pillLinks.length - 1 && (
                <span className="text-[#F3E8D2]/30 text-[10px] select-none">|</span>
              )}
            </span>
          ))}
        </nav>
      </div>

      {/* Bottom content */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 pb-8 sm:pb-10 lg:pb-14">
        {/* Wordmark */}
        <h1
          className="text-[#F3E8D2] leading-none mb-3 whitespace-nowrap"
          style={{ fontSize: 'clamp(36px, 8vw, 120px)' }}
        >
          <span style={{ fontFamily: 'RealHeadPro, Arial, sans-serif', fontWeight: 700 }}>
            Folklore
          </span>
          <em
            className="not-italic"
            style={{ fontFamily: 'FilmotypeLaSalle, Georgia, cursive', fontStyle: 'normal', fontWeight: 400 }}
          >
            haus
          </em>
          <sup style={{ fontSize: 'clamp(11px, 1.4vw, 22px)', fontFamily: 'RealHeadPro, Arial, sans-serif' }} className="align-super ml-1">®</sup>
        </h1>

        {/* Divider */}
        <div className="w-full h-px bg-[#F3E8D2]/20 mb-3 sm:mb-4" />

        {/* Tagline + CTA */}
        <div className="flex items-center justify-between gap-3">
          <p
            className="text-[#F3E8D2]/80 not-italic min-w-0"
            style={{ fontFamily: 'FilmotypeLaSalle, Georgia, cursive', fontStyle: 'normal', fontWeight: 400, fontSize: 'clamp(14px, 1.8vw, 26px)' }}
          >
            Somos una casa de marketing
          </p>

          <Link
            href="#contacto"
            className="flex items-center gap-2 sm:gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-[#F3E8D2] text-xs sm:text-sm font-medium px-3 sm:px-5 py-2 sm:py-2.5 rounded-full transition-all duration-200 backdrop-blur-sm shrink-0"
          >
            Entrar
            <span className="w-4 h-4 rounded-full bg-[#F75200] flex items-center justify-center">
              <svg viewBox="0 0 10 10" fill="none" className="w-2 h-2">
                <path d="M2 5H8M8 5L5.5 2.5M8 5L5.5 7.5" stroke="white" strokeWidth="1.2"/>
              </svg>
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
