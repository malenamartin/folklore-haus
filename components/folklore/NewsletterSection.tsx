'use client'

import { useState } from 'react'

type Status = 'idle' | 'sending' | 'success' | 'error'

export default function NewsletterSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')
  const [btnHover, setBtnHover] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setStatus('sending')

    try {
      const res = await fetch('https://formsubmit.co/ajax/hola@somosfolklore.com.ar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Nuevo contacto de ${form.name} — Folklore Haus`,
          _captcha: 'false',
        }),
      })
      const data = await res.json()
      if (data.success === 'true' || data.success === true) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full bg-transparent border-0 border-b border-[#F3E8D2]/20 pb-3 text-[#F3E8D2] placeholder-[#F3E8D2]/35 text-sm outline-none focus:border-[#F3E8D2]/60 transition-colors'

  return (
    <section id="contacto" className="bg-[#141414]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* Top rule */}
        <div className="h-px bg-[#F3E8D2]/10" />

        {/* Heading row */}
        <div className="flex items-center justify-between py-7 sm:py-9 lg:py-10 gap-4">
          <h2
            className="text-[#F75200] uppercase leading-none"
            style={{
              fontSize: 'clamp(28px, 6vw, 88px)',
              fontFamily: 'RealHeadPro, Arial, sans-serif',
              fontWeight: 900,
              letterSpacing: '-0.02em',
            }}
          >
            DESDE CUALQUIER LUGAR
          </h2>
          <em
            className="hidden sm:block text-[#F3E8D2]/50 shrink-0 leading-tight text-right"
            style={{
              fontFamily: 'SuperiorTitle, Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 900,
              fontSize: 'clamp(14px, 1.4vw, 22px)',
            }}
          >
            Cambiamos la norma
          </em>
        </div>

        {/* Bottom rule */}
        <div className="h-px bg-[#F3E8D2]/10" />

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 pt-12 pb-20 sm:pb-24 lg:pb-28 items-start">

          {/* Left — copy */}
          <div>
            <p
              className="text-[#F3E8D2]/65 leading-relaxed mb-8"
              style={{ fontSize: 'clamp(15px, 1.3vw, 18px)', fontFamily: 'RealHeadPro, Arial, sans-serif' }}
            >
              Junto a clientes de todo el mundo para construir marcas que entiendan
              el contexto y generan impacto.
            </p>
            <p
              style={{
                fontFamily: 'SuperiorTitle, Georgia, serif',
                fontStyle: 'italic',
                fontWeight: 900,
                fontSize: 'clamp(18px, 1.6vw, 24px)',
                color: '#F3E8D2',
              }}
            >
              ¡Conversemos!
            </p>
          </div>

          {/* Right — form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-10">

            {/* Nombre + Email row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <input
                type="text"
                placeholder="Nombre"
                value={form.name}
                required
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className={inputClass}
                style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}
              />
              <input
                type="email"
                placeholder="Email"
                value={form.email}
                required
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className={inputClass}
                style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}
              />
            </div>

            {/* Mensaje */}
            <input
              type="text"
              placeholder="Mensaje"
              value={form.message}
              required
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              className={inputClass}
              style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}
            />

            {/* Separator */}
            <div className="h-px bg-[#F3E8D2]/10" />

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'sending'}
              onMouseEnter={() => setBtnHover(true)}
              onMouseLeave={() => setBtnHover(false)}
              className="w-full flex items-center justify-between gap-3 rounded-full px-7 py-5 transition-all duration-200 disabled:opacity-60"
              style={{
                background: btnHover ? '#F75200' : 'rgba(255,255,255,0.07)',
                border: btnHover ? '1px solid #F75200' : '1px solid rgba(243,232,210,0.12)',
              }}
            >
              <span
                className="text-[#F3E8D2] text-sm font-medium"
                style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}
              >
                {status === 'sending' ? 'Enviando…' : status === 'success' ? '¡Mensaje enviado!' : 'Enviar mensaje'}
              </span>
              <svg viewBox="0 0 20 20" fill="none" className="w-4 h-4 text-[#F3E8D2] shrink-0">
                <path d="M4 4H16M16 4V16M16 4L4 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            {status === 'error' && (
              <p className="text-[#F75200] text-xs" style={{ fontFamily: 'RealHeadPro, Arial, sans-serif' }}>
                Hubo un error. Escribinos a hola@somosfolklore.com.ar
              </p>
            )}

          </form>
        </div>
      </div>
    </section>
  )
}
