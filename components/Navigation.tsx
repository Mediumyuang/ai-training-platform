'use client'

import Link from 'next/link'
import { useState } from 'react'

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => setIsOpen(!isOpen)
  const closeMenu = () => setIsOpen(false)

  const navLinks = [
    { href: '#how-it-works', label: 'How it Works' },
    { href: '#system', label: 'System' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className="relative z-50">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 sm:px-10 md:px-14 lg:px-16 pt-6 sm:pt-8 pb-4 sm:pb-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className="h-3.5 w-3.5 rounded-full border border-white/20 bg-white/10 shadow-[0_0_0_1px_rgba(0,0,0,0.25),0_6px_18px_rgba(0,0,0,0.45)]"
          />
          <span className="text-white/75 text-sm tracking-wide">
            Portfolio project by{' '}
            <a 
              href="mailto:lazarevnikita260@gmail.com" 
              className="hover:text-white transition-colors underline underline-offset-2"
            >
              lazarevnikita260@gmail.com
            </a>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-label={link.label}
              className="text-white/65 text-sm tracking-wide hover:text-white/85 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Burger Button - Mobile Only */}
        <button
          onClick={toggleMenu}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 z-50"
        >
          <span
            className={`block w-5 h-[1.5px] bg-white/70 rounded-full transition-all duration-300 ease-out ${
              isOpen ? 'rotate-45 translate-y-[4.5px]' : ''
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-white/70 rounded-full transition-all duration-300 ease-out ${
              isOpen ? 'opacity-0 scale-0' : ''
            }`}
          />
          <span
            className={`block w-5 h-[1.5px] bg-white/70 rounded-full transition-all duration-300 ease-out ${
              isOpen ? '-rotate-45 -translate-y-[4.5px]' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 z-40 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMenu}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`md:hidden absolute left-0 right-0 top-full bg-[#0a0b0d]/95 backdrop-blur-xl border-b border-white/5 transition-all duration-300 ease-out z-40 ${
          isOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-6 py-6 space-y-1">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block py-3 px-4 text-white/75 text-base tracking-wide hover:text-white hover:bg-white/5 rounded-xl transition-all"
              style={{
                transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      
      {/* Subtle divider with gradient fade */}
      <div className="mx-auto max-w-[1200px] h-px relative">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, transparent 0%, rgba(255,255,255,0.05) 20%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.05) 80%, transparent 100%)',
          }}
        />
      </div>
    </header>
  )
}
