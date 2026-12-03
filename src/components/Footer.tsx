'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Mail, Phone, MapPin, Lock, ExternalLink, ShieldCheck } from 'lucide-react'

export default function Footer() {
  const pathname = usePathname()

  // Si on est dans l'admin, on masque le footer public
  if (pathname?.startsWith('/admin')) {
    return null
  }

  return (
    <footer className="bg-slate-950 text-slate-400 py-16 px-4 sm:px-8 border-t border-slate-900 mt-auto">
      <div className="max-w-6xl mx-auto space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1 : Identité BWA */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-green flex items-center justify-center font-black text-white text-sm border border-brand-gold/40">
                BW
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight">BWA</span>
                <span className="text-xs text-brand-gold block font-semibold">Haïti</span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              <strong>Blessed Wing Association</strong> est une organisation pluridisciplinaire unissant le numérique, la gouvernance, l&apos;éducation, l&apos;agro-environnement, la santé et le développement communautaire.
            </p>
            <div className="flex items-start gap-2 text-xs text-slate-400">
              <MapPin size={14} className="text-brand-turquoise shrink-0 mt-0.5" />
              <span>Nord &amp; Centre, République d&apos;Haïti</span>
            </div>
          </div>

          {/* Col 2 : Liens Rapides */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Navigation
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-brand-turquoise transition-colors">Accueil</Link>
              </li>
              <li>
                <Link href="/a-propos" className="hover:text-brand-turquoise transition-colors">Notre Mission &amp; Valeurs</Link>
              </li>
              <li>
                <Link href="/equipe" className="hover:text-brand-turquoise transition-colors">L&apos;Équipe Fondatrice</Link>
              </li>
              <li>
                <Link href="/poles" className="hover:text-brand-turquoise transition-colors">Nos 5 Pôles d&apos;Expertise</Link>
              </li>
              <li>
                <Link href="/rejoindre" className="hover:text-brand-gold transition-colors font-bold text-slate-200">
                  Rejoindre BWA &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 : Pôles d'intervention */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Nos Pôles
            </h5>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/poles" className="hover:text-slate-300 transition-colors">Numérique &amp; Innovation</Link>
              </li>
              <li>
                <Link href="/poles" className="hover:text-slate-300 transition-colors">Gouvernance, Projets &amp; Recherche</Link>
              </li>
              <li>
                <Link href="/poles" className="hover:text-slate-300 transition-colors">Éducation &amp; Pédagogie</Link>
              </li>
              <li>
                <Link href="/poles" className="hover:text-slate-300 transition-colors">Agro-Environnement &amp; Climat</Link>
              </li>
              <li>
                <Link href="/poles" className="hover:text-slate-300 transition-colors">Développement Communautaire, Santé &amp; Droits</Link>
              </li>
            </ul>
          </div>

          {/* Col 4 : Coordonnées des Référents */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-white border-b border-slate-800 pb-2">
              Contacts Référents
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li className="space-y-0.5">
                <span className="text-[11px] text-brand-turquoise font-semibold block">Pôle Numérique</span>
                <a href="mailto:bentz@bittonik.com" className="text-slate-300 hover:text-white transition-colors block">
                  bentz@bittonik.com
                </a>
              </li>
              <li className="space-y-0.5">
                <span className="text-[11px] text-brand-gold font-semibold block">Pôle Gouvernance</span>
                <a href="mailto:profluxene@gmail.com" className="text-slate-300 hover:text-white transition-colors block">
                  profluxene@gmail.com
                </a>
              </li>
              <li className="space-y-0.5">
                <span className="text-[11px] text-emerald-400 font-semibold block">Pôle Éducation &amp; Agro</span>
                <a href="tel:+50933550929" className="text-slate-300 hover:text-white transition-colors block">
                  +509 3355 0929
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Ligne inférieure */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            <span>&copy; {new Date().getFullYear()} <strong>Blessed Wing Association (BWA)</strong>. Tous droits réservés.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link href="/mentions-legales" className="hover:text-slate-300 transition-colors">
              Mentions Légales
            </Link>
            <span className="text-slate-800">&bull;</span>
            <Link href="/rejoindre" className="hover:text-brand-gold transition-colors">
              Adhésion &amp; Candidature
            </Link>
            <span className="text-slate-800">&bull;</span>
            <Link href="/admin/login" className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold transition-colors">
              <Lock size={12} />
              <span>Espace Conseil &amp; Bureau</span>
            </Link>
          </div>
        </div>

      </div>
    </footer>
  )
}
