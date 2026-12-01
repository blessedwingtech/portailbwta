import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink, Mail, Phone, MapPin, Award, BookOpen, Laptop, Briefcase, ArrowRight, ShieldCheck } from 'lucide-react'

export const metadata = {
  title: "L'Équipe Fondatrice | Leadership BWA",
  description: "Découvrez les trois co-fondateurs de Blessed Wing Association (BWA) : Bentzky Louis, Luxene Joseph et Carlhff Julsaint.",
}

const founders = [
  {
    name: 'Bentzky Louis',
    title: 'Ingénieur en Informatique & Développeur Full-Stack',
    pole: 'Pôle Numérique & Innovation',
    avatarBg: 'bg-brand-green',
    initials: 'BL',
    photoUrl: '/ba.png', // Photo existante
    location: 'Lajeune, Nord, Haïti',
    email: 'bentz@bittonik.com',
    link: 'https://bentz.bittonik.com',
    linkLabel: 'Portfolio Officiel',
    bio: "Ingénieur en informatique (Licencié), développeur Full-Stack (Python/Django, Next.js, TypeScript), administrateur système Linux et formateur chevronné. Fondateur de Blessed Wing Technology (BWT), il apporte à BWA plus de 5 années d'expérience en ingénierie logicielle, infrastructures réseau, cybersécurité et formation aux compétences numériques d'avenir.",
    expertise: [
      'Génie logiciel & Full-Stack',
      'Architecture Cloud & DevOps',
      'Administration Linux & Réseaux',
      'Cybersécurité & Outils IA',
      'Pédagogie informatique solidaire'
    ],
    diplomes: [
      'Licencié en Informatique',
      'Ingénieur Systèmes & Réseaux',
      'Formateur en technologies web avancées'
    ]
  },
  {
    name: 'Luxene Joseph, M. Sc.',
    title: 'Expert en Gestion de Projets & Ingénierie Sociale',
    pole: 'Pôle Gouvernance, Projets & Recherche',
    avatarBg: 'bg-brand-turquoise',
    initials: 'LJ',
    photoUrl: null, // Fallback initiales
    location: 'Cap-Haïtien (Nord) & Hinche (Centre)',
    email: 'profluxene@gmail.com',
    link: 'https://www.linkedin.com/in/luxene-joseph-msc/',
    linkLabel: 'Profil LinkedIn',
    bio: "Professeur-chercheur et consultant international cumulant plus de dix ans d'expérience professionnelle dans la conception, le pilotage et le suivi-évaluation de projets d'envergure. Il est intervenu auprès d'institutions et de bailleurs majeurs (BID, Banque Mondiale, GIZ, AECID, DINEPA, WMI/Vinci Construction) et dirige le centre de recherche CERDIN.",
    expertise: [
      'Gestion et pilotage de projets (M&E)',
      'Ingénierie sociale & gouvernance locale',
      'Mobilisation de financements bailleurs',
      'Analyse de données (Kobo, Power BI, SPSS)',
      'Recherche IA & pilotage territorial'
    ],
    diplomes: [
      'Master II en Gestion de projet (USFAH en cours)',
      'Master en Économie & Gestion des Collectivités (UPNCH)',
      'Certifié en Sciences Juridiques (UEH / EDSEAH)',
      'Licence en Gouvernance Locale (UPNCH)'
    ]
  },
  {
    name: 'Carlhff V.G.L. Julsaint',
    title: 'Agronome & Spécialiste en Sciences de l\'Éducation',
    pole: 'Pôle Éducation, Pédagogie & Développement Durable',
    avatarBg: 'bg-brand-gold',
    initials: 'CJ',
    photoUrl: null, // Fallback initiales
    location: 'Hinche (Centre) & Lajeune (Nord)',
    email: null as string | null,
    link: null,
    linkLabel: null,
    phone: '+509 3355 0929',
    bio: "Pédagogue engagé et agronome de formation, il conjugue une vaste expérience dans la gestion d'établissements scolaires et universitaires avec un ancrage communautaire profond dans le Centre et le Nord. Fondateur du Grand Collège Nelson Mandela et de l'École Sigmund Freud, Secrétaire Adjoint de l'Université Charlemagne Péralte (UCPEC) et formateur IDEJEN, il porte la vision éducative et environnementale de BWA.",
    expertise: [
      'Sciences de l\'éducation & Pédagogie active',
      'Agronomie & Agriculture durable',
      'Gestion d\'établissements scolaires',
      'Mobilisation communautaire & Jeunesse',
      'Élevage, pépinières & reboisement'
    ],
    diplomes: [
      'Faculté d\'Agronomie (FAUCNH, 2005-2010)',
      'Licencié en Sciences de l\'Éducation / SVT',
      'Finissant en Sciences Juridiques & Théologie (IBS)',
      'Certifié en Développement Durable (IFDD / Université Senghor)'
    ]
  }
]

export default function EquipePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      
      {/* En-tête Hero */}
      <header className="bg-gradient-to-br from-brand-green via-emerald-900 to-slate-950 text-white py-16 sm:py-24 px-4 sm:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-turquoise/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto relative z-10 space-y-4">
          <Link href="/" className="inline-flex items-center gap-2 text-emerald-300 hover:text-white text-xs font-bold transition-colors">
            &larr; Retour à l&apos;accueil
          </Link>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-emerald-400/30 text-emerald-200 text-xs sm:text-sm font-semibold">
            <Award size={14} className="text-brand-gold" />
            <span>Direction Collégiale</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            L&apos;Équipe Fondatrice
          </h1>
          <p className="text-emerald-100/90 text-base sm:text-xl max-w-3xl leading-relaxed">
            Trois expertises complémentaires au service d&apos;une vision unifiée pour Haïti.
          </p>
        </div>
      </header>

      {/* Profils détaillés */}
      <main className="max-w-5xl mx-auto py-16 px-4 sm:px-8 space-y-12">
        
        {founders.map((founder, idx) => (
          <div 
            key={founder.name}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm hover:shadow-md transition-shadow space-y-6"
          >
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 border-b border-slate-100 pb-6">
              
              {/* Photo ou Fallback Initiales */}
              <div className="shrink-0">
                {founder.photoUrl ? (
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-emerald-500/20 shadow-md">
                    <Image 
                      src={founder.photoUrl} 
                      alt={founder.name} 
                      fill 
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl ${founder.avatarBg} text-white font-black text-3xl flex items-center justify-center shadow-md border-4 border-white`}>
                    {founder.initials}
                  </div>
                )}
              </div>

              {/* Titre & Contacts */}
              <div className="flex-grow text-center sm:text-left space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-brand-turquoise bg-teal-50 px-3 py-1 rounded-full border border-teal-200 inline-block">
                  {founder.pole}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {founder.name}
                </h2>
                <p className="text-brand-green font-bold text-sm sm:text-base">
                  {founder.title}
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-3 text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin size={13} className="text-slate-400" />
                    <span>{founder.location}</span>
                  </span>
                  {founder.email && (
                    <>
                      <span>&bull;</span>
                      <a href={`mailto:${founder.email}`} className="text-slate-700 hover:text-brand-green flex items-center gap-1 font-semibold">
                        <Mail size={13} className="text-brand-gold" />
                        <span>{founder.email}</span>
                      </a>
                    </>
                  )}
                  {founder.phone && (
                    <>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1 text-slate-700 font-semibold">
                        <Phone size={13} className="text-emerald-500" />
                        <span>{founder.phone}</span>
                      </span>
                    </>
                  )}
                  {founder.link && (
                    <>
                      <span>&bull;</span>
                      <a 
                        href={founder.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-brand-gold hover:underline flex items-center gap-1 font-bold"
                      >
                        <span>{founder.linkLabel}</span>
                        <ExternalLink size={12} />
                      </a>
                    </>
                  )}
                </div>
              </div>

            </div>

            {/* Biographie */}
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Parcours &amp; Responsabilités
              </h4>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {founder.bio}
              </p>
            </div>

            {/* Blocs Compétences & Diplômes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2.5">
                <h5 className="text-xs font-extrabold text-brand-green uppercase tracking-wide flex items-center gap-1.5">
                  <Briefcase size={14} />
                  <span>Champs d&apos;Expertise Majeurs</span>
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {founder.expertise.map((e) => (
                    <li key={e} className="flex items-start gap-2">
                      <span className="text-brand-turquoise font-black">&bull;</span>
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-2.5">
                <h5 className="text-xs font-extrabold text-brand-gold uppercase tracking-wide flex items-center gap-1.5">
                  <BookOpen size={14} />
                  <span>Formation Universitaire</span>
                </h5>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {founder.diplomes.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <span className="text-brand-gold font-black">&bull;</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        ))}

        {/* Section Appel à Candidatures */}
        <section className="bg-gradient-to-r from-emerald-950 to-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl">
          <h3 className="text-2xl sm:text-3xl font-extrabold">Rejoignez le Noyau Fondateur</h3>
          <p className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Pour structurer nos 5 pôles d&apos;action, nous accueillons des membres fondateurs et collaborateurs engagés aux côtés de notre équipe.
          </p>
          <Link
            href="/rejoindre"
            className="inline-flex items-center gap-2 bg-brand-gold hover:bg-amber-400 text-slate-950 font-extrabold py-3.5 px-8 rounded-full transition-all shadow-md hover:scale-105"
          >
            <span>Postuler dès maintenant</span>
            <ArrowRight size={18} />
          </Link>
        </section>

      </main>
    </div>
  )
}
