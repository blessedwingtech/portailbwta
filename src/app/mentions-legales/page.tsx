import Link from 'next/link'
import { ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react'

export const metadata = {
  title: 'Mentions Légales & Confidentialité | BWA',
  description: 'Mentions légales, éditeur technique (Blessed Wing Technology), politique de confidentialité et protection des données de la Blessed Wing Association (BWA).',
}

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="bg-slate-950 text-white py-14 px-4 sm:px-8 border-b border-slate-900">
        <div className="max-w-4xl mx-auto space-y-4">
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white font-bold transition-colors">
            <ArrowLeft size={14} />
            <span>Retour à l&apos;accueil</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
            Mentions Légales &amp; Confidentialité
          </h1>
          <p className="text-slate-400 text-sm">
            Dernière mise à jour : Décembre 2026
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-8 space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">

        {/* 1. Éditeur de la plateforme et organisation porteuse */}
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            1. Éditeur Technique &amp; Organisation Porteuse
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2 text-xs sm:text-sm">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-turquoise block">
                Éditeur Technique de la Plateforme
              </span>
              <p className="font-bold text-slate-900 text-base">Blessed Wing Technology (BWT)</p>
              <p className="text-slate-600">
                Conception, développement logiciel, maintenance technique et administration de l&apos;infrastructure du portail.
              </p>
              <p>
                Site officiel :{' '}
                <a
                  href="https://bwt.bittonik.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-green font-bold hover:underline inline-flex items-center gap-1"
                >
                  <span>bwt.bittonik.com</span>
                  <ExternalLink size={12} />
                </a>
              </p>
              <p>
                Contact technique :{' '}
                <a href="mailto:contact@bittonik.com" className="text-brand-green hover:underline">
                  contact@bittonik.com
                </a>
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2 text-xs sm:text-sm">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-gold block">
                Organisation Associative
              </span>
              <p className="font-bold text-slate-900 text-base">Blessed Wing Association (BWA)</p>
              <p className="text-slate-600">
                Initiative associative pluridisciplinaire opérant en République d&apos;Haïti (Nord &amp; Centre), responsable des programmes, des pôles d&apos;expertise et de l&apos;examen des candidatures.
              </p>
              <p className="text-slate-500">
                Statut : Initiative associative en cours d&apos;enregistrement et d&apos;homologation officielle.
              </p>
            </div>
          </div>
        </section>

        {/* 2. Direction collégiale et contacts référents */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            2. Direction Collégiale &amp; Référents des Pôles
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <strong>Pôle Numérique &amp; Innovation :</strong> Bentzky Louis —{' '}
              <a href="mailto:bentz@bittonik.com" className="text-brand-green hover:underline">bentz@bittonik.com</a>
            </li>
            <li>
              <strong>Pôle Gouvernance, Projets &amp; Recherche :</strong> Luxene Joseph, M. Sc. —{' '}
              <a href="mailto:profluxene@gmail.com" className="text-brand-green hover:underline">profluxene@gmail.com</a>
            </li>
            <li>
              <strong>Pôle Éducation &amp; Pôle Agro-Environnement :</strong> Carlhff V.G.L. Julsaint —{' '}
              <a href="tel:+50933550929" className="text-brand-green hover:underline">+509 3355 0929</a>
            </li>
          </ul>
        </section>

        {/* 3. Hébergement & Sécurité */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            3. Hébergement &amp; Infrastructure Technique
          </h2>
          <p>
            Le portail web et sa base de données sont hébergés sur un serveur privé virtuel (VPS) sécurisé, administré par <strong>Blessed Wing Technology (BWT)</strong> avec isolation par conteneurs (Docker) et chiffrement TLS de bout en bout. Les pièces justificatives téléversées (CV, photos de profil, documents d&apos;archives) sont stockées via un service de stockage objet sécurisé (Cloudflare R2) avec mécanisme de repli local redondant.
          </p>
        </section>

        {/* 4. Protection des données personnelles */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            4. Protection des Données Personnelles (Candidatures &amp; Membres)
          </h2>
          <p>
            Dans le cadre des appels à candidatures et de la gestion associative, <strong>BWA</strong> (avec l&apos;appui technique de <strong>BWT</strong>) collecte uniquement les données nécessaires à l&apos;étude des dossiers : identité, coordonnées de contact, localisation générale, parcours académique, expériences, références et pièces jointes (CV, photo optionnelle).
          </p>
          <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-200 text-xs sm:text-sm text-emerald-950 space-y-2">
            <p className="font-bold flex items-center gap-1.5">
              <ShieldCheck size={16} className="text-brand-green" />
              <span>Engagements stricts de confidentialité et de minimisation :</span>
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Minimisation :</strong> aucun numéro d&apos;identification nationale ou fiscale (CIN, NIF, passeport) ni aucune donnée financière n&apos;est exigé lors de la soumission d&apos;une candidature.
              </li>
              <li>
                <strong>Finalité exclusive :</strong> les données sont destinées uniquement à l&apos;évaluation des candidatures et à la coordination interne par les membres habilités du Bureau Exécutif et de la commission de sélection.
              </li>
              <li>
                <strong>Non-cession :</strong> aucune donnée personnelle n&apos;est vendue, louée ou transmise à des tiers à des fins commerciales ou publicitaires.
              </li>
              <li>
                <strong>Conservation &amp; Droits :</strong> les données sont conservées pour la durée du processus de sélection et de la vie associative. Tout candidat peut exercer son droit d&apos;accès, de rectification ou de suppression définitive de son dossier en écrivant à{' '}
                <a href="mailto:contact@bittonik.com" className="underline font-semibold">contact@bittonik.com</a>.
              </li>
            </ul>
          </div>
        </section>

        {/* 5. Propriété intellectuelle */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            5. Propriété Intellectuelle
          </h2>
          <p>
            L&apos;architecture logicielle, le code source et l&apos;infrastructure technique de la plateforme sont la propriété de <strong>Blessed Wing Technology (BWT)</strong>. Les contenus éditoriaux, la dénomination « Blessed Wing Association (BWA) » et les documents associatifs publiés sur ce portail relèvent de la responsabilité de <strong>BWA</strong>. Toute reproduction ou réutilisation non autorisée des contenus ou marques est interdite.
          </p>
        </section>

        {/* 6. Cookies et mesure d'audience */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            6. Cookies &amp; Mesure d&apos;Audience
          </h2>
          <p>
            Ce portail n&apos;utilise <strong>aucun cookie publicitaire ou de pistage tiers</strong>. Seuls des cookies techniques strictement nécessaires à la sécurité et à l&apos;authentification de l&apos;espace exécutif sont utilisés. La mesure d&apos;audience interne respecte la vie privée des visiteurs et ne stocke aucune adresse IP en clair de façon permanente.
          </p>
        </section>

        {/* 7. Limitation de responsabilité */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            7. Responsabilité &amp; Disponibilité
          </h2>
          <p>
            <strong>Blessed Wing Technology (BWT)</strong> met en œuvre les moyens raisonnables pour assurer la disponibilité, la sécurité et la continuité du service. Toutefois, ni BWT ni BWA ne sauraient être tenus responsables des interruptions temporaires liées à la maintenance, aux mises à jour de sécurité ou aux aléas des réseaux de télécommunications.
          </p>
        </section>

      </main>
    </div>
  )
}
