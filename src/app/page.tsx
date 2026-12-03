import Link from 'next/link'
import Image from 'next/image'
import { 
  Laptop, 
  Building2, 
  BookOpen, 
  Sprout, 
  Handshake, 
  ArrowRight, 
  CheckCircle2, 
  Target, 
  Globe, 
  Award, 
  ShieldCheck, 
  Sparkles,
  Users,
  Compass,
  ExternalLink,
  ChevronRight
} from 'lucide-react'

export const metadata = {
  title: "Blessed Wing Association (BWA) | Organisation Pluridisciplinaire en Haïti",
  description: "Portail associatif de la Blessed Wing Association (BWA). Synergie du Numérique, de la Gouvernance, de l'Éducation et de l'Agro-environnement au service du développement haïtien.",
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-brand-turquoise selection:text-white">
      
      {/* =========================================================================
          HERO SECTION : Vision Pluridisciplinaire BWA
          ========================================================================= */}
      <section className="relative bg-gradient-to-br from-brand-green via-emerald-950 to-slate-950 text-white py-20 sm:py-32 px-4 sm:px-8 lg:px-16 overflow-hidden">
        
        {/* Cercles d'ambiance lumineuse */}
        <div className="absolute top-0 right-0 w-[550px] h-[550px] bg-brand-turquoise/20 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-gold/15 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10 text-center space-y-8">
          
          {/* Badge officiel */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-200 text-xs sm:text-sm font-semibold tracking-wide">
            <Globe size={15} className="text-brand-gold animate-pulse" />
            <span>Association Pluridisciplinaire &bull; Nord &amp; Centre, Haïti</span>
          </div>

          {/* Grand Titre */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
            Bâtissons l&apos;avenir d&apos;Haïti par la synergie des savoirs.
          </h1>

          {/* Sous-titre */}
          <p className="text-base sm:text-xl text-emerald-100/90 max-w-3xl mx-auto leading-relaxed font-normal">
            La <strong>Blessed Wing Association (BWA)</strong> conjugue l&apos;ingénierie numérique, la gouvernance de projet, les sciences de l&apos;éducation, l&apos;agro-environnement et la santé communautaire. Ensemble, unissons nos forces pour propulser le potentiel de nos communautés.
          </p>

          {/* Boutons d'Action (CTA) */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/rejoindre" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-brand-gold hover:bg-amber-400 text-slate-950 font-black text-base sm:text-lg py-4 px-9 rounded-full transition-all shadow-xl hover:shadow-2xl hover:scale-[1.03] active:scale-[0.98]"
            >
              <span>Rejoindre l&apos;Association</span>
              <ArrowRight size={20} />
            </Link>

            <Link 
              href="/a-propos" 
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-bold text-base py-4 px-8 rounded-full transition-all backdrop-blur-xs"
            >
              <Compass size={18} />
              <span>Découvrir notre mission</span>
            </Link>
          </div>

          {/* Grille de 4 Métriques Clés */}
          <div className="pt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10">
              <span className="block text-2xl sm:text-3xl font-black text-brand-gold">3</span>
              <span className="text-xs sm:text-sm text-emerald-100 font-medium">Expertises Réunies</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10">
              <span className="block text-2xl sm:text-3xl font-black text-brand-turquoise">5</span>
              <span className="text-xs sm:text-sm text-emerald-100 font-medium">Pôles d&apos;Action</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10">
              <span className="block text-2xl sm:text-3xl font-black text-brand-gold">Nord &amp; Centre</span>
              <span className="text-xs sm:text-sm text-emerald-100 font-medium">Ancrage Territorial</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10">
              <span className="block text-2xl sm:text-3xl font-black text-emerald-300">100%</span>
              <span className="text-xs sm:text-sm text-emerald-100 font-medium">Pluridisciplinaire</span>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 2 : LES 5 PÔLES STRATÉGIQUES D'ACTION
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-16 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-turquoise bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200">
              Structure &amp; Spécialités
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Nos 5 Domaines d&apos;Expertise
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Une organisation conçue pour articuler compétences pointues et retombées concrètes sur le terrain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            {/* Pôle 1 */}
            <div className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-brand-turquoise/60 transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-50 text-brand-turquoise flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Laptop size={24} />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-turquoise block">Pôle 01</span>
                <h3 className="text-xl font-black text-slate-900">Numérique &amp; Innovation</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Génie logiciel, cloud, cybersécurité, IA et réseaux. Doter les jeunes de compétences techniques de classe mondiale adaptées aux opportunités locales et internationales.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-bold text-brand-green">
                <span>Réf. Bentzky Louis</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Pôle 2 */}
            <div className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-brand-gold/60 transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-brand-gold flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Building2 size={24} />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-gold block">Pôle 02</span>
                <h3 className="text-xl font-black text-slate-900">Gouvernance, Projets &amp; Recherche</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Gestion de projets aux normes internationales, suivi-évaluation (M&amp;E), mobilisation de financements bailleurs et analyse quantitative de données de terrain.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-bold text-brand-green">
                <span>Réf. Luxene Joseph, M. Sc.</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Pôle 3 */}
            <div className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-brand-green/60 transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-brand-green flex items-center justify-center group-hover:scale-110 transition-transform">
                  <BookOpen size={24} />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-green block">Pôle 03</span>
                <h3 className="text-xl font-black text-slate-900">Éducation &amp; Pédagogie</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Sciences de l&apos;éducation, formation des formateurs, gestion d&apos;établissements scolaires et méthodes d&apos;apprentissage actif et inclusif.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-bold text-brand-green">
                <span>Réf. Carlhff Julsaint</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Pôle 4 */}
            <div className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-emerald-400 transition-all flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-green-50 text-emerald-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Sprout size={24} />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 block">Pôle 04</span>
                <h3 className="text-xl font-black text-slate-900">Agro-Environnement &amp; Climat</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Agriculture durable, jardins améliorés, gestion des bassins versants, pépinières, zootechnie et renforcement de la sécurité alimentaire locale.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-bold text-brand-green">
                <span>Réf. Carlhff Julsaint &amp; Experts</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Pôle 5 */}
            <div className="bg-white p-7 rounded-3xl border border-slate-200/80 shadow-2xs hover:shadow-md hover:border-indigo-400 transition-all flex flex-col justify-between group md:col-span-2 lg:col-span-2">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Handshake size={24} />
                </div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 block">Pôle 05</span>
                <h3 className="text-xl font-black text-slate-900">Développement Communautaire, Santé &amp; Droits</h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
                  Santé communautaire et prévention, mobilisation citoyenne des jeunes, entrepreneuriat social, accompagnement juridique, inclusion et renforcement du tissu associatif en Haïti et dans la diaspora.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between text-xs font-bold text-brand-green">
                <span>Direction Collégiale BWA</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

          </div>

          <div className="text-center">
            <Link 
              href="/poles" 
              className="inline-flex items-center gap-2 text-sm sm:text-base font-extrabold text-brand-green hover:text-brand-turquoise transition-colors"
            >
              <span>Découvrir le programme complet de chaque pôle</span>
              <ChevronRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 3 : L'ÉQUIPE FONDATRICE (DIRECTION COLLÉGIALE)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-16 bg-white">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-green bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
              Direction &amp; Gouvernance
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Une Équipe Fondatrice Complémentaire
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              La force de BWA repose sur l&apos;alliance de professionnels confirmés alliant rigueur académique, expérience de terrain et engagement communautaire.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Profil 1 : Bentzky Louis */}
            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-200/90 hover:border-brand-turquoise/60 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between text-center sm:text-left">
              <div className="space-y-4">
                <div className="relative w-24 h-24 rounded-2xl overflow-hidden mx-auto sm:mx-0 border-3 border-emerald-500/20 shadow-md">
                  <Image src="/ba.png" alt="Bentzky Louis" fill className="object-cover" />
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand-turquoise bg-teal-50 px-2.5 py-1 rounded-md">
                    Numérique &amp; Innovation
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-2">Bentzky Louis</h3>
                  <p className="text-xs font-bold text-brand-green">Ingénieur en Informatique &bull; Fondateur BWT</p>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Développeur Full-Stack, administrateur systèmes Linux et formateur. Plus de 5 ans d&apos;expertise dans la création d&apos;infrastructures logicielles et l&apos;encadrement d&apos;apprenants.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-200/70 mt-6 flex items-center justify-between text-xs">
                <a href="mailto:bentz@bittonik.com" className="text-slate-500 hover:text-brand-green font-semibold">
                  bentz@bittonik.com
                </a>
                <a href="https://bentz.bittonik.com" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline flex items-center gap-1 font-bold">
                  Portfolio <ExternalLink size={11} />
                </a>
              </div>
            </div>

            {/* Profil 2 : Luxene Joseph */}
            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-200/90 hover:border-brand-gold/60 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between text-center sm:text-left">
              <div className="space-y-4">
                <div className="w-24 h-24 rounded-2xl bg-brand-turquoise text-white font-black text-3xl flex items-center justify-center mx-auto sm:mx-0 shadow-md border-3 border-white">
                  LJ
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand-gold bg-amber-50 px-2.5 py-1 rounded-md">
                    Gouvernance &amp; Projets
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-2">Luxene Joseph, M. Sc.</h3>
                  <p className="text-xs font-bold text-brand-green">Expert Gestion de Projet &bull; Consultant</p>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Professeur-chercheur et consultant cumulant plus de 10 ans d&apos;expérience auprès des bailleurs (BID, BM, GIZ, AECID) et spécialiste du suivi-évaluation et de l&apos;ingénierie sociale.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-200/70 mt-6 flex items-center justify-between text-xs">
                <a href="mailto:profluxene@gmail.com" className="text-slate-500 hover:text-brand-green font-semibold">
                  profluxene@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/luxene-joseph-msc/" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline flex items-center gap-1 font-bold">
                  LinkedIn <ExternalLink size={11} />
                </a>
              </div>
            </div>

            {/* Profil 3 : Carlhff Julsaint */}
            <div className="bg-slate-50 rounded-3xl p-7 border border-slate-200/90 hover:border-brand-green/60 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between text-center sm:text-left">
              <div className="space-y-4">
                <div className="w-24 h-24 rounded-2xl bg-brand-gold text-slate-950 font-black text-3xl flex items-center justify-center mx-auto sm:mx-0 shadow-md border-3 border-white">
                  CJ
                </div>
                <div>
                  <span className="text-[11px] font-black uppercase tracking-wider text-brand-green bg-emerald-50 px-2.5 py-1 rounded-md">
                    Éducation &amp; Agro
                  </span>
                  <h3 className="text-xl font-black text-slate-900 mt-2">Carlhff V.G.L. Julsaint</h3>
                  <p className="text-xs font-bold text-brand-green">Sciences de l&apos;Éducation &bull; Agronome</p>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  Fondateur d&apos;établissements scolaires (GCNM, Sigmund Freud), Secrétaire Adjoint UCPEC et spécialiste en agriculture durable (IFDD/Senghor, FAUCNH) avec un fort ancrage à Hinche.
                </p>
              </div>
              <div className="pt-6 border-t border-slate-200/70 mt-6 flex items-center justify-between text-xs">
                <a href="tel:+50933550929" className="text-slate-500 hover:text-brand-green font-semibold">
                  +509 3355 0929
                </a>
                <span className="text-slate-400 font-semibold">Hinche, Centre</span>
              </div>
            </div>

          </div>

          <div className="text-center">
            <Link 
              href="/equipe" 
              className="inline-flex items-center gap-2 text-sm sm:text-base font-extrabold text-brand-green hover:text-brand-turquoise transition-colors"
            >
              <span>Consulter les biographies complètes et diplômes</span>
              <ChevronRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 4 : FEUILLE DE ROUTE STRATÉGIQUE (AVEC COQUILLE CORRIGÉE)
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-16 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-6xl mx-auto space-y-16">
          
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-brand-green tracking-tight">
              Notre Feuille de Route
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Les étapes méthodiques du déploiement de la Blessed Wing Association vers un impact territorial durable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            
            {/* Phase 01 */}
            <div className="relative p-7 rounded-2xl border border-slate-200 border-l-4 border-l-brand-turquoise bg-white shadow-2xs hover:shadow-md transition-shadow space-y-3">
              <span className="text-xs font-black text-brand-turquoise uppercase tracking-wider">Phase 01</span>
              <h4 className="text-lg font-black text-slate-900">Appel aux Fondateurs</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Rassembler les membres fondateurs et alliés stratégiques à travers le pays et la diaspora pour structurer les comités exécutifs des 5 pôles.
              </p>
            </div>

            {/* Phase 02 */}
            <div className="relative p-7 rounded-2xl border border-slate-200 border-l-4 border-l-brand-gold bg-white shadow-2xs hover:shadow-md transition-shadow space-y-3">
              <span className="text-xs font-black text-brand-gold uppercase tracking-wider">Phase 02</span>
              <h4 className="text-lg font-black text-slate-900">Structuration Légale</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Consolidation des statuts associatifs, homologation administrative et signature des premières conventions partenariales.
              </p>
            </div>

            {/* Phase 03 - Coquille corrigée : L'activation */}
            <div className="relative p-7 rounded-2xl border border-slate-200 border-l-4 border-l-amber-500 bg-white shadow-2xs hover:shadow-md transition-shadow space-y-3">
              <span className="text-xs font-black text-amber-500 uppercase tracking-wider">Phase 03</span>
              <h4 className="text-lg font-black text-slate-900">L&apos;activation Pédagogique</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Lancement des premières cohortes de formation et actions pilotes (tech, gestion, agro, santé communautaire) dans le Nord et le Centre.
              </p>
            </div>

            {/* Phase 04 */}
            <div className="relative p-7 rounded-2xl border border-slate-200 border-l-4 border-l-brand-green bg-white shadow-2xs hover:shadow-md transition-shadow space-y-3">
              <span className="text-xs font-black text-brand-green uppercase tracking-wider">Phase 04</span>
              <h4 className="text-lg font-black text-slate-900">Laboratoire &amp; Rayonnement</h4>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Déploiement d&apos;un centre de recherche appliquée (IA, résilience climatique, gouvernance locale) et essaimage vers d&apos;autres communes.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          SECTION 5 : GRAND APPEL AUX FORCES VIVES
          ========================================================================= */}
      <section className="py-20 sm:py-28 px-4 sm:px-8 lg:px-16 bg-slate-950 text-white relative overflow-hidden">
        
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-brand-green/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-brand-turquoise/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center space-y-12 relative z-10">
          
          <div className="space-y-4">
            <span className="text-xs sm:text-sm font-black uppercase tracking-widest text-brand-gold bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/20">
              Appel aux Forces Vives d&apos;Haïti
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
              Rejoignez le Noyau Fondateur BWA
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Vous êtes <strong>ingénieur</strong>, <strong>gestionnaire de projet</strong>, <strong>enseignant</strong>, <strong>agronome</strong>, <strong>professionnel de la santé</strong>, <strong>juriste</strong> ou <strong>entrepreneur social</strong> ? Vos compétences peuvent transformer concrètement des trajectoires de vie.
            </p>
          </div>

          <div className="bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-3xl p-6 sm:p-10 max-w-2xl mx-auto shadow-2xl text-left space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <h3 className="text-xl font-bold text-brand-gold flex items-center gap-2">
                  <Target size={22} className="text-brand-gold" />
                  <span>Candidature Membre Fondateur</span>
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Sélection pour concevoir et animer les programmes de l&apos;association.
                </p>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-black text-xs shrink-0">
                Candidatures Ouvertes
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              Cet appel est ouvert aux professionnels, chercheurs, formateurs et porteurs d&apos;initiatives souhaitant s&apos;engager durablement au sein de nos 5 pôles et participer au développement de nos projets.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300">
              <li className="flex items-center gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <CheckCircle2 size={16} className="text-brand-turquoise shrink-0" />
                <span>Partage des idéaux solidaires</span>
              </li>
              <li className="flex items-center gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <CheckCircle2 size={16} className="text-brand-turquoise shrink-0" />
                <span>Volonté d&apos;impact communautaire</span>
              </li>
              <li className="flex items-center gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <CheckCircle2 size={16} className="text-brand-turquoise shrink-0" />
                <span>Ouverture aux synergies interdisciplinaires</span>
              </li>
              <li className="flex items-center gap-2.5 bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
                <CheckCircle2 size={16} className="text-brand-turquoise shrink-0" />
                <span>Vision à long terme pour Haïti</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 flex justify-center">
            <Link 
              href="/rejoindre" 
              className="w-full sm:w-auto text-center inline-flex items-center justify-center gap-3 bg-brand-gold hover:bg-amber-400 text-slate-950 font-black text-lg sm:text-xl py-4 px-10 rounded-full transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Déposer ma Candidature</span>
              <ArrowRight size={22} />
            </Link>
          </div>

        </div>
      </section>

    </div>
  )
}
