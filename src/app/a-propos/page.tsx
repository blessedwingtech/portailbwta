import Link from 'next/link'
import { Heart, Globe, Users, Lightbulb, ArrowRight, CheckCircle2, Shield, Compass, Sparkles } from 'lucide-react'

export const metadata = {
  title: 'Notre Mission & Vision',
  description: 'Découvrez la genèse, la vision et les valeurs fondamentales de Blessed Wing Association (BWA), initiative associative solidaire en Haïti.',
}

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* En-tête Hero */}
      <header className="bg-gradient-to-br from-brand-green via-emerald-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm font-semibold">
            <Compass size={14} className="text-brand-gold" />
            <span>À Propos de l&apos;Organisation</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Notre Mission &amp; Notre Vision
          </h1>
          <p className="text-emerald-100/90 text-base sm:text-xl max-w-3xl leading-relaxed">
            Blessed Wing Association (BWA) unit trois expertises complémentaires pour répondre aux défis majeurs de la jeunesse et des communautés en Haïti.
          </p>
        </div>
      </header>

      {/* Contenu principal */}
      <main className="max-w-5xl mx-auto py-16 px-4 sm:px-8 space-y-16">
        
        {/* Section Genèse & Identité */}
        <section className="space-y-6">
          <div className="inline-block">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-turquoise bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
              Origines &amp; Vocation
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
              Une convergence multidisciplinaire pour Haïti
            </h2>
          </div>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Fondée à Lajeune (Campus AEM, Département du Nord), avec un rayonnement actif vers le Centre (Hinche) et tout le pays, la <strong>Blessed Wing Association (BWA)</strong> est une initiative associative autonome née du constat qu&apos;aucun défi complexe ne peut être résolu en silo.
          </p>
          <p className="text-slate-700 text-base sm:text-lg leading-relaxed">
            Pour bâtir un développement pérenne, il est impératif de conjuguer la puissance transformatrice des <strong>technologies numériques</strong>, la rigueur de la <strong>gouvernance de projet et de la recherche</strong>, et l&apos;ancrage vital des <strong>sciences de l&apos;éducation, de l&apos;environnement et de l&apos;agronomie</strong>.
          </p>
        </section>

        {/* 4 Piliers éthiques */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-green">
              Nos Valeurs Fondatrices
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Les principes qui guident chaque programme, collaboration et engagement de l&apos;association.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-7 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 hover:border-brand-turquoise transition-colors shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-brand-turquoise flex items-center justify-center">
                <Heart size={24} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg">Zéro Barrière Financière</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Le talent, la motivation et l&apos;envie de contribuer ne doivent jamais être freinés par l&apos;argent. Notre modèle solidaire ouvre l&apos;accès au savoir sans discrimination économique.
              </p>
            </div>

            <div className="p-7 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 hover:border-brand-gold transition-colors shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-brand-gold flex items-center justify-center">
                <Globe size={24} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg">Ancrage Territorial</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Des actions conçues avec et pour les communautés locales, du Nord (Lajeune, Cap-Haïtien) au Centre (Hinche, Thomonde) et dans la diaspora.
              </p>
            </div>

            <div className="p-7 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 hover:border-brand-green transition-colors shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-brand-green flex items-center justify-center">
                <Lightbulb size={24} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg">Excellence &amp; Rigueur</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Qu&apos;il s&apos;agisse de génie logiciel, de méthodologies de suivi-évaluation ou de pédagogie active, nous appliquons des standards professionnels élevés.
              </p>
            </div>

            <div className="p-7 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 hover:border-indigo-400 transition-colors shadow-2xs">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Users size={24} />
              </div>
              <h3 className="font-extrabold text-slate-900 text-lg">Synergie Pluridisciplinaire</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                La mise en commun de compétences variées (ingénieurs, universitaires, agronomes, juristes) permet d&apos;élaborer des solutions holistiques et durables.
              </p>
            </div>
          </div>
        </section>

        {/* Appel à l'action */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-extrabold">Participez à la construction de BWA</h3>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Nous recrutons actuellement les 15 membres fondateurs qui façonneront les statuts, les programmes et les premiers déploiements de terrain de l&apos;association.
          </p>
          <div>
            <Link
              href="/rejoindre"
              className="inline-flex items-center gap-2 bg-brand-gold hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 px-8 rounded-full transition-all shadow-lg hover:scale-105"
            >
              <span>Soumettre ma candidature</span>
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

      </main>
    </div>
  )
}
