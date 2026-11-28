import Link from 'next/link'
import { Laptop, Building2, BookOpen, Sprout, Handshake, ArrowRight, CheckCircle2, Target } from 'lucide-react'

export const metadata = {
  title: 'Nos 5 Pôles d\'Expertise | BWA',
  description: 'Découvrez les 5 pôles d\'intervention de Blessed Wing Association : Numérique, Gouvernance, Éducation, Agro-Environnement et Développement Communautaire.',
}

const poles = [
  {
    num: '01',
    title: 'Numérique & Innovation',
    subtitle: 'Génie Logiciel, Cloud, Réseaux, Cybersécurité & IA',
    icon: Laptop,
    color: 'teal',
    responsable: 'Bentzky Louis (Ingénieur Informaticien)',
    description: 'Ce pôle conçoit, déploie et enseigne les technologies numériques modernes. Notre objectif est de doter les jeunes haïtiens de compétences techniques de classe internationale, adaptées au travail à distance, à l\'entrepreneuriat technologique et aux besoins croissants des institutions locales.',
    axes: [
      'Formation intensive en programmation Full-Stack (Python, Django, Next.js, TypeScript)',
      'Administration de serveurs Linux, réseaux et infrastructures cloud résilientes',
      'Sensibilisation et protection en cybersécurité pour les PME et organisations',
      'Intégration d\'outils d\'Intelligence Artificielle générative et d\'automatisation',
      'Bureautique avancée et anglais technique pour le marché international'
    ]
  },
  {
    num: '02',
    title: 'Gouvernance, Projets & Recherche',
    subtitle: 'Gestion de Projet, Suivi-Évaluation (M&E) & Financements',
    icon: Building2,
    color: 'blue',
    responsable: 'Luxene Joseph, M. Sc. (Expert en Développement)',
    description: 'Ce pôle structure et professionnalise l\'ingénierie de projet en Haïti. Il accompagne les organisations dans la réponse aux appels d\'offres des bailleurs internationaux (BID, Banque Mondiale, UE, etc.), élabore des systèmes de suivi-évaluation par résultats et mène des recherches appliquées sur la gouvernance locale.',
    axes: [
      'Conception et pilotage de projets de développement selon les normes bailleurs',
      'Mise en place de dispositifs de Suivi-Évaluation (M&E) et d\'Assistance Technique par Résultats (ATPR)',
      'Collecte et analyse quantitative de données de terrain (KoboToolbox, Power BI, SPSS, R)',
      'Renforcement des capacités institutionnelles des collectivités et municipalités',
      'Recherche universitaire appliquée sur l\'IA et le pilotage de projets territoriaux'
    ]
  },
  {
    num: '03',
    title: 'Éducation, Pédagogie & Développement Durable',
    subtitle: 'Sciences de l\'Éducation, Innovation Pédagogique & Établissements',
    icon: BookOpen,
    color: 'purple',
    responsable: 'Carlhff V.G.L. Julsaint (Licencié en Sciences de l\'Éducation)',
    description: 'Ce pôle repense la transmission du savoir en alliant pédagogie active, formation des maîtres et gestion d\'établissements d\'excellence. Il favorise l\'apprentissage tout au long de la vie pour bâtir une jeunesse critique, créative et autonome.',
    axes: [
      'Accompagnement pédagogique et formation continue des enseignants',
      'Création et gestion d\'établissements scolaires et professionnels modèles',
      'Éducation aux sciences de la vie et de la terre (SVT) et aux enjeux climatiques',
      'Programmes d\'alphabétisation fonctionnelle et numérique dans les zones périurbaines',
      'Approches pédagogiques inclusives sans barrière financière'
    ]
  },
  {
    num: '04',
    title: 'Agro-Environnement & Sécurité Alimentaire',
    subtitle: 'Agronomie Durable, Élevage, Pépinières & Reforestation',
    icon: Sprout,
    color: 'green',
    responsable: 'Carlhff V.G.L. Julsaint & Experts Associés',
    description: 'Ancré dans les réalités rurales du Nord et du Centre d\'Haïti, ce pôle promeut une agriculture productive, écologique et résiliente face aux dérèglements climatiques, afin d\'assurer la souveraineté alimentaire des communautés.',
    axes: [
      'Techniques d\'agriculture durable, jardins tropicaux améliorés (JTA) et agroécologie',
      'Mise en place et gestion de pépinières communautaires et reboisement de bassins versants',
      'Amélioration des filières d\'élevage et soins zootechniques locaux',
      'Protection des sols contre l\'érosion et traitement des ravines',
      'Valorisation et transformation locale des produits agricoles'
    ]
  },
  {
    num: '05',
    title: 'Développement Communautaire & Juridique',
    subtitle: 'Mobilisation des Jeunes, Droits & Entrepreneuriat Social',
    icon: Handshake,
    color: 'amber',
    responsable: 'Direction Collégiale BWA',
    description: 'Le socle transversal qui fait le pont entre toutes les initiatives. Ce pôle mobilise les forces vives citoyennes, soutient les initiatives des jeunes, éclaire sur les aspects juridiques et promeut l\'économie sociale et solidaire.',
    axes: [
      'Animation et mentorat des organisations de jeunesse locales',
      'Incubation et accompagnement de micro-projets entrepreneuriaux',
      'Sensibilisation aux droits fondamentaux et formalisation légale des initiatives',
      'Création de synergies territoriales entre le Nord, le Centre et la Diaspora',
      'Organisation d\'ateliers civiques, de conférences et de colloques communautaires'
    ]
  }
]

export default function PolesPage() {
  return (
    <div className="min-h-screen bg-white">
      
      {/* Header Hero */}
      <header className="bg-gradient-to-br from-brand-green via-emerald-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2 text-emerald-300 hover:text-white text-xs font-bold transition-colors">
            &larr; Retour à l&apos;accueil
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm font-semibold">
            <Target size={14} className="text-brand-gold" />
            <span>Structure Opérationnelle</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Nos 5 Pôles d&apos;Intervention
          </h1>
          <p className="text-emerald-100/90 text-base sm:text-xl max-w-3xl leading-relaxed">
            Une architecture pluridisciplinaire pensée pour répondre de manière globale et interconnectée aux priorités haïtiennes.
          </p>
        </div>
      </header>

      {/* Liste des 5 pôles */}
      <main className="max-w-5xl mx-auto py-16 px-4 sm:px-8 space-y-12">
        
        {poles.map((pole) => {
          const Icon = pole.icon
          return (
            <section 
              key={pole.num}
              className="bg-slate-50 rounded-3xl p-6 sm:p-10 border border-slate-200/90 hover:border-brand-turquoise/40 transition-all space-y-6 shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4 border-b border-slate-200/70 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center text-brand-green shrink-0">
                    <Icon size={28} />
                  </div>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-brand-turquoise">
                      Pôle {pole.num}
                    </span>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                      {pole.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-0.5">
                      {pole.subtitle}
                    </p>
                  </div>
                </div>

                <div className="sm:text-right shrink-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                    Référent du pôle
                  </span>
                  <span className="text-xs font-bold text-brand-green">
                    {pole.responsable}
                  </span>
                </div>
              </div>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {pole.description}
              </p>

              <div className="space-y-3 bg-white p-5 rounded-2xl border border-slate-200/80">
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                  Axes Stratégiques d&apos;Action :
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-700">
                  {pole.axes.map((axe, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-brand-green shrink-0 mt-0.5" />
                      <span>{axe}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </section>
          )
        })}

        {/* CTA Candidature par pôle */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-extrabold">Votre profil correspond à l&apos;un de nos pôles ?</h3>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Dans notre formulaire de candidature, sélectionnez vos pôles d&apos;intérêt et partagez votre expérience pour intégrer l&apos;équipe fondatrice.
          </p>
          <Link
            href="/rejoindre"
            className="inline-flex items-center gap-2 bg-brand-gold hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 px-8 rounded-full transition-all shadow-md hover:scale-105"
          >
            <span>Choisir mon pôle &amp; Postuler</span>
            <ArrowRight size={18} />
          </Link>
        </section>

      </main>
    </div>
  )
}
