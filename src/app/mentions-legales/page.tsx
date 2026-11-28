import Link from 'next/link'
import { ShieldCheck, Mail, MapPin, ArrowLeft } from 'lucide-react'

export const metadata = {
  title: 'Mentions Légales & Confidentialité',
  description: 'Mentions légales, politique de confidentialité et conditions d\'adhésion de la Blessed Wing Association (BWA).',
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
            Dernière mise à jour : Novembre 2026
          </p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto py-12 px-4 sm:px-8 space-y-10 text-slate-700 text-sm sm:text-base leading-relaxed">
        
        {/* Éditeur */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            1. Éditeur de la Plateforme
          </h2>
          <p>
            Le présent portail web est édité par la <strong>Blessed Wing Association (BWA)</strong>, organisation associative indépendante, dont le siège est établi à :
          </p>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1 text-xs sm:text-sm">
            <p className="font-bold text-slate-900">Blessed Wing Association (BWA)</p>
            <p>Campus AEM, Lajeune, Département du Nord, République d&apos;Haïti</p>
            <p className="text-slate-500">Statut : Initiative associative en cours d&apos;enregistrement et d&apos;homologation officielle.</p>
          </div>
        </section>

        {/* Direction et contacts */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            2. Direction Collégiale &amp; Référents
          </h2>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li><strong>Pôle Numérique &amp; Infrastructures :</strong> Bentzky Louis — <a href="mailto:bentz@bittonik.com" className="text-brand-green hover:underline">bentz@bittonik.com</a></li>
            <li><strong>Pôle Gouvernance, Projets &amp; Recherche :</strong> Luxene Joseph, M. Sc. — <a href="mailto:profluxene@gmail.com" className="text-brand-green hover:underline">profluxene@gmail.com</a></li>
            <li><strong>Pôle Éducation &amp; Agro-Environnement :</strong> Carlhff V.G.L. Julsaint — <a href="mailto:carlhff@bwa.ht" className="text-brand-green hover:underline">carlhff@bwa.ht</a></li>
          </ul>
        </section>

        {/* Protection des données personnelles */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            3. Protection des Données Personnelles (Candidatures &amp; Membres)
          </h2>
          <p>
            Dans le cadre du processus d&apos;adhésion et de sélection des membres fondateurs, la Blessed Wing Association collecte des données personnelles (état civil, parcours professionnel, coordonnées, CV).
          </p>
          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-xs sm:text-sm text-emerald-950 space-y-2">
            <p className="font-bold">Engagements stricts de confidentialité :</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Aucun numéro d&apos;identification fiscale ou nationale (NIF/CIN) n&apos;est exigé lors de la candidature préliminaire.</li>
              <li>Les données soumises sont exclusivement réservées à l&apos;examen des dossiers par les membres habilités du Conseil et Bureau Exécutif.</li>
              <li>Aucune donnée n&apos;est vendue, cédée ou transmise à des tiers sans consentement préalable exprès.</li>
              <li>Conformément aux principes de transparence, tout candidat peut demander la consultation, la rectification ou la suppression définitive de son dossier en écrivant au secrétariat.</li>
            </ul>
          </div>
        </section>

        {/* Hébergement & Sécurité */}
        <section className="space-y-3">
          <h2 className="text-xl font-extrabold text-slate-900 border-b border-slate-200 pb-2">
            4. Hébergement &amp; Sécurité Technique
          </h2>
          <p>
            Le portail est hébergé sur des serveurs sécurisés conteneurisés (Docker) et les documents justificatifs (CV, attestations) sont protégés par un stockage chiffré cloud (Cloudflare R2 avec bascule locale résiliente).
          </p>
        </section>

      </main>
    </div>
  )
}
