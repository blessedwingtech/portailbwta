import ApplicationForm from '@/components/ApplicationForm'
import { ArrowLeft, Target, Shield, Users, Sparkles } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
  title: 'Postuler à BWA | Candidature Membre Fondateur',
  description: 'Rejoignez la vision associative de Blessed Wing Association (BWA). Déposez votre candidature pour intégrer le noyau fondateur en Haïti.',
}

export default function RejoindrePage() {
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col text-slate-900 selection:bg-brand-gold selection:text-slate-950">
      
      {/* Header Page */}
      <header className="bg-gradient-to-br from-brand-green via-emerald-950 to-slate-950 text-white py-12 sm:py-16 px-4 sm:px-8 lg:px-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-brand-turquoise/15 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-gold/15 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2 text-emerald-300 hover:text-white text-xs font-bold transition-colors group">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Retour à l&apos;accueil</span>
          </Link>

          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm font-semibold tracking-wide">
              <Target size={14} className="text-brand-gold" />
              <span>Appel à Candidatures &bull; BWA</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              Dossier d&apos;Adhésion &amp; Candidature
            </h1>
            <p className="text-emerald-100/90 text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl">
              La <strong>Blessed Wing Association (BWA)</strong> rassemble des compétences transversales. Que vous soyez <strong className="text-white">professionnel du numérique</strong>, <strong className="text-white">gestionnaire de projet</strong>, <strong className="text-white">pédagogue</strong>, <strong className="text-white">agronome</strong>, <strong className="text-white">professionnel de la santé</strong>, <strong className="text-white">juriste</strong> ou <strong className="text-white">entrepreneur social</strong>, remplissez ce formulaire pour participer à la structuration de nos 5 pôles d&apos;action.
            </p>

            <div className="pt-2 flex flex-wrap gap-3 text-xs sm:text-sm text-emerald-200 font-medium">
              <span className="inline-flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-700/60 px-3 py-1.5 rounded-xl">
                <Shield size={15} className="text-brand-gold" />
                <span>Données Confidentielles (Aucun NIF/CIN exigé)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-700/60 px-3 py-1.5 rounded-xl">
                <Users size={15} className="text-brand-turquoise" />
                <span>Sélection sur dossier et entretien</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Formulaire Principal */}
      <main className="flex-grow py-8 sm:py-14 px-3 sm:px-6 md:px-12 -mt-6 sm:-mt-8 relative z-20">
        <div className="max-w-4xl mx-auto">
          <ApplicationForm />
        </div>
      </main>

    </div>
  )
}
