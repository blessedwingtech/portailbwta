'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X, Lock, Users, Target, ArrowRight } from 'lucide-react'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/', label: 'Accueil' },
  { href: '/a-propos', label: 'Notre Mission' },
  { href: '/equipe', label: 'Notre Équipe' },
  { href: '/poles', label: 'Nos Pôles' },
  { href: '/rejoindre', label: 'Rejoindre' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  // Si on est dans l'admin, on masque la navbar publique
  if (pathname?.startsWith('/admin')) {
    return null
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Logo & Nom */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-brand-green flex items-center justify-center font-black text-white text-base shadow-md border-2 border-brand-gold/40 group-hover:scale-105 transition-transform">
              BW
            </div>
            <div className="flex flex-col">
              <span className="font-black text-slate-900 text-lg sm:text-xl tracking-tight flex items-center gap-1.5 leading-none">
                <span>BWA</span>
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold"></span>
              </span>
              <span className="text-[11px] font-semibold text-slate-500 tracking-wide mt-1">
                Blessed Wing Association
              </span>
            </div>
          </Link>

          {/* Navigation Bureau */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-bold transition-colors ${
                    isActive
                      ? 'text-brand-green border-b-2 border-brand-green pb-1'
                      : 'text-slate-600 hover:text-brand-green'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          {/* Boutons Action */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-brand-green bg-slate-100 hover:bg-slate-200/80 px-3.5 py-2 rounded-xl transition-all"
            >
              <Lock size={13} className="text-brand-gold" />
              <span>Espace Bureau</span>
            </Link>

            <Link
              href="/rejoindre"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-slate-950 bg-brand-gold hover:bg-amber-400 px-4 py-2 rounded-xl transition-all shadow-xs hover:shadow-md hover:scale-[1.02]"
            >
              <span>Postuler (15 Retenus)</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/admin/login"
              className="p-2 text-slate-600 hover:text-brand-green rounded-lg"
              title="Espace Bureau"
            >
              <Lock size={18} />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Menu"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* Menu déroulant Mobile */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in fade-in slide-in-from-top-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                  isActive
                    ? 'bg-emerald-50 text-brand-green'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-brand-green'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/rejoindre"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-3 rounded-xl bg-brand-gold font-extrabold text-slate-950 text-sm shadow-xs"
            >
              Postuler au Noyau Fondateur &rarr;
            </Link>
            <Link
              href="/admin/login"
              onClick={() => setIsOpen(false)}
              className="w-full text-center py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center gap-1.5"
            >
              <Lock size={14} />
              <span>Accès Espace Conseil &amp; Bureau</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
