'use client'

import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { applicationSchema, ApplicationFormData } from '@/lib/schemas'
import { Loader2, Plus, Trash2, Check, ShieldCheck, CheckCircle2, Globe, Sparkles } from 'lucide-react'

// Pôles d'intervention BWA
const POLES_LIST = [
  'Numérique & Innovation',
  'Gouvernance, Projets & Recherche',
  'Éducation, Pédagogie & Développement Durable',
  'Agro-Environnement & Sécurité Alimentaire',
  'Développement Communautaire, Santé & Droits'
]

// Expertises associées par pôle
const EXPERTISES_BY_POLE: Record<string, string[]> = {
  'Numérique & Innovation': [
    'Génie Logiciel / Développement Web & Mobile',
    'Réseaux, Télécommunications & Infrastructure IT',
    'Cybersécurité & Cloud',
    'Intelligence Artificielle & Data Science',
    'Analyse de Données (Data Analyst)',
    'Design / Infographie / UI-UX',
    'Bureautique Avancée & Support IT',
    'Autre domaine numérique'
  ],
  'Gouvernance, Projets & Recherche': [
    'Gestion & Pilotage de Projets',
    'Économie & Finances Publiques',
    'Suivi-Évaluation (M&E) & ATPR',
    'Statistiques & Analyse Quantitative',
    'Gouvernance Locale & Décentralisation',
    'Ingénierie Sociale & Diagnostic',
    'Mobilisation de Financements (Bailleurs)',
    'Enseignement Supérieur & Recherche Appliquée',
    'Autre domaine gouvernance'
  ],
  'Éducation, Pédagogie & Développement Durable': [
    'Sciences de l\'Éducation & Pédagogie',
    'Psychopédagogie & Accompagnement',
    'Enseignement Universitaire',
    'Formation Professionnelle & Continue',
    'Gestion d\'Établissements Scolaires',
    'Sciences de la Vie et de la Terre (SVT)',
    'Pédagogie Active & E-Learning',
    'Autre domaine éducatif'
  ],
  'Agro-Environnement & Sécurité Alimentaire': [
    'Agronomie & Agriculture Durable',
    'Environnement & Changements Climatiques',
    'Génie Hydraulique & Gestion de l\'Eau',
    'Médecine Vétérinaire & Zootechnie',
    'Sécurité & Souveraineté Alimentaire',
    'Jardins Tropicaux Améliorés (JTA) & Pépinières',
    'Gestion des Bassins Versants & Érosion',
    'Autre domaine agro-environnemental'
  ],
  'Développement Communautaire, Santé & Droits': [
    'Médecine & Soins Infirmiers',
    'Santé Publique & Santé Communautaire',
    'Nutrition, Épidémiologie & Prévention',
    'Psychologie & Santé Mentale',
    'Sciences Juridiques / Droit / Avocat',
    'Sociologie & Travail Social',
    'Développement Local & Mobilisation Jeunesse',
    'Entrepreneuriat Social & ESS',
    'Genre & Inclusion Sociale',
    'Autre engagement communautaire ou santé'
  ]
}

// Rôles étendus
const ROLE_LIST = [
  'Membre fondateur / Allié actif',
  'Formateur & expert technique (bénévole)',
  'Formateur / consultant (rémunéré sur projets)',
  'Responsable ou co-responsable d\'un pôle',
  'Partenaire stratégique / Représentant d\'organisation',
  'Parrain / Donateur (soutien solidaire)',
  'Collaborateur projet / Développeur / Analyste',
  'Chercheur / Universitaire associé',
  'Apprenant motivé (parcours d\'excellence)',
  'Entrepreneur social / Porteur d\'initiative',
  'Autre contribution'
]

// Départements haïtiens
const DEPARTMENTS_LIST = [
  'Nord',
  'Centre',
  'Nord-Est',
  'Nord-Ouest',
  'Artibonite',
  'Ouest',
  'Sud',
  'Sud-Est',
  'Grand\'Anse',
  'Nippes',
  'Diaspora (États-Unis)',
  'Diaspora (Canada)',
  'Diaspora (France / Europe)',
  'Diaspora (République Dominicaine / Caraïbes)',
  'Autre'
]

export default function ApplicationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [fileError, setFileError] = useState('')
  const [honeypot, setHoneypot] = useState('') // Anti-spam piège invisible

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, label: string) => {
    setFileError('')
    const file = e.target.files?.[0]
    if (file && file.size > 5 * 1024 * 1024) {
      const sizeMo = (file.size / (1024 * 1024)).toFixed(2)
      setFileError(`⚠️ Le fichier sélectionné pour [${label}] est trop lourd (${sizeMo} Mo). La limite maximale autorisée est de 5 Mo (5 MB).`)
      e.target.value = ''
    }
  }

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm<ApplicationFormData>({
    resolver: zodResolver(applicationSchema) as any,
    defaultValues: {
      status: 'etudiant',
      poleInterets: ['Numérique & Innovation'],
      department: 'Nord',
      educations: [{ degree: '', institution: '', year: '', field: '' }],
      achievements: [],
      references: [{ name: '', contact: '', relation: '' }],
      roles: ['Membre fondateur / Allié actif'],
      expertise: [],
      langues: [
        { langue: 'Créole haïtien', niveau: 'Langue maternelle' },
        { langue: 'Français', niveau: 'Courant' }
      ]
    }
  })

  const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({ control, name: 'educations' })
  const { fields: achFields, append: appendAch, remove: removeAch } = useFieldArray({ control, name: 'achievements' })
  const { fields: refFields, append: appendRef, remove: removeRef } = useFieldArray({ control, name: 'references' })

  const currentStatus = watch('status')
  const selectedPoles = watch('poleInterets') || []

  // Calcul dynamique des expertises en fonction des pôles cochés
  const computedExpertises: string[] = Array.from(
    new Set(
      selectedPoles.flatMap((p: string) => EXPERTISES_BY_POLE[p] || [])
    )
  )

  const onSubmit = async (data: ApplicationFormData) => {
    // Vérification anti-spam honeypot
    if (honeypot) {
      console.warn('Bot detected by honeypot')
      setSubmitSuccess(true) // Rejet silencieux
      return
    }

    setIsSubmitting(true)
    setSubmitError('')
    try {
      const formData = new FormData()
      
      const payload = {
        ...data,
        consentedAt: new Date().toISOString(),
        consentVersion: '2026-11-v1'
      }

      formData.append('data', JSON.stringify(payload))
      
      const fileInput = document.getElementById('cv-upload') as HTMLInputElement
      if (fileInput?.files?.[0]) {
        formData.append('cv', fileInput.files[0])
      }
      
      const photoInput = document.getElementById('photo-upload') as HTMLInputElement
      if (photoInput?.files?.[0]) {
        formData.append('photo', photoInput.files[0])
      }

      const res = await fetch('/api/apply', {
        method: 'POST',
        body: formData
      })

      if (!res.ok) {
        const errorData = await res.json()
        throw new Error(errorData.error || 'Erreur lors de la soumission de votre dossier.')
      }

      setSubmitSuccess(true)
    } catch (err: any) {
      setSubmitError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitSuccess) {
    return (
      <div className="bg-emerald-50 border-2 border-emerald-300 p-8 sm:p-14 rounded-3xl text-center shadow-xl max-w-2xl mx-auto space-y-6">
        <div className="w-20 h-20 bg-emerald-100 text-brand-green rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner border-2 border-emerald-300">
          <ShieldCheck size={44} />
        </div>
        <h3 className="text-2xl sm:text-4xl font-black text-brand-green">
          Candidature Enregistrée avec Succès !
        </h3>
        <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
          Merci pour votre engagement auprès de la <strong>Blessed Wing Association (BWA)</strong>. Votre dossier de candidature fondatrice a été scellé et transmis à notre commission collégiale de sélection.
        </p>
        <div className="bg-white p-5 rounded-2xl border border-emerald-200 text-xs sm:text-sm text-slate-700 space-y-1 text-left">
          <p className="font-bold text-slate-900 flex items-center gap-1.5 text-emerald-800">
            <Check size={16} /> Prochaines étapes :
          </p>
          <p>&bull; Analyse comparée des profils et compétences par pôle d&apos;expertise.</p>
          <p>&bull; Entretien de cadrage avec la direction collégiale pour les profils présélectionnés.</p>
          <p>&bull; Notification par courriel ou téléphone.</p>
        </div>
      </div>
    )
  }

  const InputField = ({ label, name, type = 'text', required = false, error, placeholder = '', ...props }: any) => (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-xs sm:text-sm font-semibold text-slate-800 flex items-center justify-between">
        <span>{label} {required && <span className="text-rose-500">*</span>}</span>
      </label>
      <input 
        type={type} 
        {...register(name)} 
        placeholder={placeholder}
        className={`w-full border rounded-xl px-3.5 py-2.5 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all ${error ? 'border-rose-500 focus:ring-rose-400' : 'border-slate-300 shadow-2xs hover:border-slate-400'}`} 
        {...props} 
      />
      {error && <span className="text-xs font-medium text-rose-500">{error.message}</span>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12 bg-white p-5 sm:p-8 md:p-12 rounded-3xl shadow-xl border border-slate-200/80">
      
      {/* Honeypot invisible anti-spam */}
      <input 
        type="text" 
        value={honeypot} 
        onChange={(e) => setHoneypot(e.target.value)} 
        style={{ display: 'none' }} 
        tabIndex={-1} 
        autoComplete="off" 
      />

      {submitError && (
        <div className="bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-xl text-rose-800 text-sm font-medium">
          <p>{submitError}</p>
        </div>
      )}

      {/* =====================================================================
          ÉTAPE 01 : PÔLES D'INTERVENTION
          ===================================================================== */}
      <section className="space-y-5">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Étape 01</span>
          <h3 className="text-lg sm:text-2xl font-bold text-brand-green">
            Vos Pôles d&apos;Intérêt Majeurs
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dans quel(s) domaine(s) souhaitez-vous mettre vos compétences au service de BWA ? (Sélectionnez au moins un pôle)
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {POLES_LIST.map((pole) => {
            const isChecked = selectedPoles.includes(pole)
            return (
              <label 
                key={pole}
                className={`flex items-start gap-3 p-4 rounded-2xl border cursor-pointer transition-all shadow-2xs ${
                  isChecked 
                    ? 'bg-emerald-50/70 border-brand-green shadow-xs' 
                    : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <input 
                  type="checkbox" 
                  value={pole} 
                  {...register('poleInterets')} 
                  className="w-4 h-4 rounded text-brand-green focus:ring-brand-green shrink-0 mt-0.5" 
                />
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-slate-900 block leading-snug">{pole}</span>
                  <span className="text-[11px] text-slate-500 block">
                    {pole === 'Numérique & Innovation' && 'Génie logiciel, télécoms, cybersécurité, IA, data'}
                    {pole === 'Gouvernance, Projets & Recherche' && 'Gestion projets, économie, M&E, statistiques, recherche'}
                    {pole === 'Éducation, Pédagogie & Développement Durable' && 'Pédagogie, psychopédagogie, formation pro, écoles'}
                    {pole === 'Agro-Environnement & Sécurité Alimentaire' && 'Agronomie, climat, hydraulique, vétérinaire'}
                    {pole === 'Développement Communautaire, Santé & Droits' && 'Santé communautaire, droits, travail social, genre & inclusion'}
                  </span>
                </div>
              </label>
            )
          })}
        </div>
        <p className="text-[11px] text-slate-500 italic">
          Ces profils ne sont pas nécessairement exclusifs. Un même professionnel peut cocher et apporter des compétences à plusieurs pôles.
        </p>
        {errors.poleInterets && <p className="text-xs font-medium text-rose-500">{errors.poleInterets.message}</p>}
      </section>

      {/* =====================================================================
          ÉTAPE 02 : STATUT ACTUEL
          ===================================================================== */}
      <section className="space-y-4">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Étape 02</span>
          <h3 className="text-lg sm:text-2xl font-bold text-brand-green">Votre Statut Actuel</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {['etudiant', 'salarie', 'independant', 'sans_emploi', 'autre'].map((s) => (
            <label 
              key={s} 
              className={`cursor-pointer border text-xs sm:text-sm font-semibold p-3 sm:py-3.5 rounded-xl text-center transition-all shadow-2xs flex items-center justify-center gap-1.5 ${
                currentStatus === s 
                  ? 'bg-brand-green text-white border-brand-green shadow-md scale-[1.02]' 
                  : 'bg-slate-50/80 text-slate-700 border-slate-200 hover:bg-slate-100/80 hover:border-slate-300'
              }`}
            >
              <input type="radio" value={s} {...register('status')} className="hidden" />
              <span className="capitalize">{s.replace('_', ' ')}</span>
              {currentStatus === s && <Check size={16} className="text-brand-gold shrink-0" />}
            </label>
          ))}
        </div>
        {errors.status && <p className="text-xs font-medium text-rose-500">{errors.status.message}</p>}
      </section>

      {/* =====================================================================
          ÉTAPE 03 : INFORMATIONS PERSONNELLES
          ===================================================================== */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Étape 03</span>
          <h3 className="text-lg sm:text-2xl font-bold text-brand-green">Informations Personnelles</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <InputField label="Nom de famille" name="lastName" required error={errors.lastName} placeholder="Ex: Joseph" />
          <InputField label="Prénom" name="firstName" required error={errors.firstName} placeholder="Ex: Jean" />
          <InputField label="Date de naissance" name="birthDate" type="date" required error={errors.birthDate} />
          
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-xs sm:text-sm font-semibold text-slate-800">Sexe <span className="text-rose-500">*</span></label>
            <select 
              {...register('gender')} 
              className={`w-full border rounded-xl px-3.5 py-2.5 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all shadow-2xs ${errors.gender ? 'border-rose-500' : 'border-slate-300 hover:border-slate-400'}`}
            >
              <option value="">Sélectionner votre genre...</option>
              <option value="M">Masculin</option>
              <option value="F">Féminin</option>
              <option value="Autre">Autre</option>
            </select>
            {errors.gender && <span className="text-xs font-medium text-rose-500">{errors.gender.message}</span>}
          </div>

          <InputField label="Nationalité" name="nationality" required error={errors.nationality} placeholder="Ex: Haïtienne" />
          <InputField label="Téléphone principal (WhatsApp)" name="phone" required error={errors.phone} placeholder="+509 XXXX XXXX" />
          <InputField label="Adresse courriel" name="email" type="email" required error={errors.email} placeholder="nom@exemple.com" />
          
          {/* Département en Select contrôlé */}
          <div className="flex flex-col gap-1.5 w-full">
            <label className="text-xs sm:text-sm font-semibold text-slate-800">
              Département / Région de résidence <span className="text-rose-500">*</span>
            </label>
            <select 
              {...register('department')} 
              className={`w-full border rounded-xl px-3.5 py-2.5 bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all shadow-2xs ${errors.department ? 'border-rose-500' : 'border-slate-300 hover:border-slate-400'}`}
            >
              {DEPARTMENTS_LIST.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && <span className="text-xs font-medium text-rose-500">{errors.department.message}</span>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          <InputField label="Commune / Ville" name="commune" required error={errors.commune} placeholder="Ex: Cap-Haïtien, Hinche, Pignon..." />
          <InputField label="Section communale / Quartier" name="section" required error={errors.section} placeholder="Ex: Centre, Thomonde, Haut-du-Cap..." />
          <div className="sm:col-span-2">
            <InputField label="Adresse précise" name="address" required error={errors.address} placeholder="Numéro, rue, quartier..." />
          </div>
        </div>

        <div className="pt-2">
          <div className="flex flex-col gap-2 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            <label className="text-xs sm:text-sm font-semibold text-slate-800">
              Photo d&apos;identité / Profil <span className="text-slate-400 text-xs font-normal">(Optionnel, JPG/PNG, Max 5MB)</span>
            </label>
            <input 
              type="file" 
              id="photo-upload" 
              accept="image/*" 
              onChange={(e) => handleFileChange(e, 'Photo de profil')}
              className="text-xs sm:text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs sm:file:text-sm file:font-bold file:bg-emerald-100 file:text-brand-green hover:file:bg-emerald-200 cursor-pointer transition-colors" 
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          ÉTAPE 04 : PROFIL PROFESSIONNEL & EXPERTISES DYNAMIQUES
          ===================================================================== */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Étape 04</span>
          <h3 className="text-lg sm:text-2xl font-bold text-brand-green">
            Parcours &amp; Expertises Métiers
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {(currentStatus === 'salarie' || currentStatus === 'independant') && (
            <>
              <InputField label="Profession / Spécialité actuelle" name="profession" error={errors.profession} placeholder="Ex: Enseignant, Développeur, Agronome..." />
              <InputField label="Employeur / Institution" name="employer" error={errors.employer} placeholder="Ex: Ministère, ONG, Établissement, Indépendant..." />
            </>
          )}
          <InputField label="Années d'expérience professionnelle" name="experience" type="number" min="0" error={errors.experience} placeholder="Ex: 5" />
          <InputField label="Liens professionnels (LinkedIn, Portfolio, GitHub...)" name="portfolio" error={errors.portfolio} placeholder="https://..." />
        </div>
        
        {/* Expertises dynamiques basées sur les pôles sélectionnés */}
        <div className="pt-2 space-y-3">
          <label className="text-xs sm:text-sm font-semibold text-slate-800 block">
            Vos compétences spécifiques <span className="text-slate-500 font-normal">(adaptées aux pôles choisis)</span> <span className="text-rose-500">*</span>
          </label>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {computedExpertises.map((exp) => (
              <label 
                key={exp} 
                className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm font-medium text-slate-800 cursor-pointer hover:bg-emerald-50/50 hover:border-brand-turquoise/50 transition-all shadow-2xs"
              >
                <input 
                  type="checkbox" 
                  value={exp} 
                  {...register('expertise')} 
                  className="w-4 h-4 rounded text-brand-green focus:ring-brand-green shrink-0" 
                />
                <span className="select-none leading-snug">{exp}</span>
              </label>
            ))}
          </div>
          {errors.expertise && <span className="text-xs font-medium text-rose-500 block">{errors.expertise.message}</span>}
        </div>

        {/* Upload CV */}
        <div className="pt-2">
          <div className="flex flex-col gap-2 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
            <label className="text-xs sm:text-sm font-semibold text-slate-800">
              Curriculum Vitae / CV <span className="text-slate-400 text-xs font-normal">(PDF ou DOCX, Max 5MB recommandé)</span>
            </label>
            <input 
              type="file" 
              id="cv-upload" 
              accept=".pdf,.doc,.docx" 
              onChange={(e) => handleFileChange(e, 'CV')}
              className="text-xs sm:text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs sm:file:text-sm file:font-bold file:bg-amber-100 file:text-amber-900 hover:file:bg-amber-200 cursor-pointer transition-colors" 
            />
          </div>
        </div>
      </section>

      {/* =====================================================================
          ÉTAPE 05 : FORMATION ACADÉMIQUE
          ===================================================================== */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Étape 05</span>
            <h3 className="text-lg sm:text-2xl font-bold text-brand-green">Formation Académique</h3>
          </div>
          <button 
            type="button" 
            onClick={() => appendEdu({ degree: '', institution: '', year: '', field: '' })} 
            className="text-xs sm:text-sm inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-brand-green border border-emerald-200/80 px-3.5 py-2 rounded-xl font-bold transition-all self-start sm:self-auto shadow-2xs"
          >
            <Plus size={16} /> Ajouter une formation
          </button>
        </div>

        {eduFields.map((field, index) => (
          <div key={field.id} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 bg-slate-50/80 border border-slate-200/80 rounded-2xl relative shadow-2xs">
            <InputField label="Diplôme / Niveau" name={`educations.${index}.degree`} required error={errors?.educations?.[index]?.degree} placeholder="Ex: Licence, Master, Ingénieur" />
            <InputField label="Institution / Université" name={`educations.${index}.institution`} required error={errors?.educations?.[index]?.institution} placeholder="Ex: UEH, UPNCH, FAUCNH..." />
            <InputField label="Année d'obtention" name={`educations.${index}.year`} required error={errors?.educations?.[index]?.year} placeholder="Ex: 2023" />
            <InputField label="Filière / Spécialisation" name={`educations.${index}.field`} required error={errors?.educations?.[index]?.field} placeholder="Ex: Éducation, Agronomie, Informatique..." />
            {index > 0 && (
              <button 
                type="button" 
                onClick={() => removeEdu(index)} 
                title="Supprimer cette formation"
                className="absolute -right-2 sm:-right-3 -top-2 sm:-top-3 w-8 h-8 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all shadow-md border border-rose-200"
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
        {errors.educations && <p className="text-xs font-medium text-rose-500">{errors.educations.message}</p>}
      </section>

      {/* =====================================================================
          ÉTAPE 06 : PROJETS & RÉALISATIONS
          ===================================================================== */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Étape 06</span>
            <h3 className="text-lg sm:text-2xl font-bold text-brand-green">
              Projets &amp; Réalisations <span className="text-slate-400 text-sm font-normal">(Optionnel)</span>
            </h3>
          </div>
          <button 
            type="button" 
            onClick={() => appendAch({ title: '', description: '', link: '', year: '' })} 
            className="text-xs sm:text-sm inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-brand-green border border-emerald-200/80 px-3.5 py-2 rounded-xl font-bold transition-all self-start sm:self-auto shadow-2xs"
          >
            <Plus size={16} /> Ajouter une réalisation
          </button>
        </div>

        {achFields.length === 0 && (
          <p className="text-xs sm:text-sm text-slate-500 italic bg-slate-50 p-4 rounded-xl border border-slate-100 text-center">
            Vous avez dirigé un projet de développement, conçu un programme scolaire, piloté une pépinière ou déployé une application ? Cliquez sur &laquo; Ajouter une réalisation &raquo; pour la valoriser.
          </p>
        )}

        {achFields.map((field, index) => (
          <div key={field.id} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-5 sm:p-6 bg-slate-50/80 border border-slate-200/80 rounded-2xl relative shadow-2xs">
            <InputField label="Titre de la réalisation" name={`achievements.${index}.title`} error={errors?.achievements?.[index]?.title} placeholder="Ex: Projet de pépinière communale" />
            <InputField label="Description brève" name={`achievements.${index}.description`} error={errors?.achievements?.[index]?.description} placeholder="Ex: Encadrement de 20 jeunes à Hinche..." />
            <InputField label="Lien ou référence web" name={`achievements.${index}.link`} error={errors?.achievements?.[index]?.link} placeholder="https://..." />
            <InputField label="Année / Période" name={`achievements.${index}.year`} error={errors?.achievements?.[index]?.year} placeholder="Ex: 2024" />
            <button 
              type="button" 
              onClick={() => removeAch(index)} 
              title="Supprimer cette réalisation"
              className="absolute -right-2 sm:-right-3 -top-2 sm:-top-3 w-8 h-8 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all shadow-md border border-rose-200"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </section>

      {/* =====================================================================
          ÉTAPE 07 : MOTIVATION, RÔLE & RÉFÉRENCES
          ===================================================================== */}
      <section className="space-y-6">
        <div className="border-b border-slate-200 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-gold">Étape 07</span>
          <h3 className="text-lg sm:text-2xl font-bold text-brand-green">
            Engagement &amp; Rôle Souhaité
          </h3>
        </div>
        
        {/* Rôles */}
        <div className="space-y-3">
          <label className="text-xs sm:text-sm font-semibold text-slate-800 block">
            Rôle(s) envisagé(s) au sein de Blessed Wing Association (BWA) <span className="text-rose-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {ROLE_LIST.map((role) => (
              <label 
                key={role} 
                className="flex items-start gap-3 p-3 bg-slate-50 border border-slate-200/80 rounded-xl text-xs sm:text-sm font-medium text-slate-800 cursor-pointer hover:bg-emerald-50/50 hover:border-brand-turquoise/50 transition-all shadow-2xs"
              >
                <input 
                  type="checkbox" 
                  value={role} 
                  {...register('roles')} 
                  className="w-4 h-4 rounded text-brand-green focus:ring-brand-green shrink-0 mt-0.5" 
                />
                <span className="select-none leading-snug">{role}</span>
              </label>
            ))}
          </div>
          {errors.roles && <span className="text-xs font-medium text-rose-500 block">{errors.roles.message}</span>}
        </div>

        {/* Motivation */}
        <div className="flex flex-col gap-1.5 w-full">
          <label className="text-xs sm:text-sm font-semibold text-slate-800">
            Votre motivation &amp; vision pour BWA <span className="text-rose-500">*</span>
          </label>
          <textarea 
            {...register('motivation')} 
            rows={5} 
            className={`w-full border rounded-xl px-4 py-3 bg-white text-slate-900 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-turquoise transition-all shadow-2xs ${errors.motivation ? 'border-rose-500' : 'border-slate-300 hover:border-slate-400'}`} 
            placeholder="Partagez pourquoi vous souhaitez rejoindre le noyau fondateur de BWA, comment votre expertise contribuera au développement d'Haïti et votre vision de la solidarité et de l'impact communautaire (min. 50 caractères)..."
          ></textarea>
          {errors.motivation && <span className="text-xs font-medium text-rose-500">{errors.motivation.message}</span>}
        </div>

        <InputField label="Disponibilité & Mode d'implication" name="availability" required error={errors.availability} placeholder="Ex: 8h/semaine (Présentiel Nord/Centre, Hybride ou En ligne)..." />

        {/* Références */}
        <div className="pt-6 border-t border-slate-100 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <label className="text-xs sm:text-sm font-semibold text-slate-800 block">
                Personne(s) de référence <span className="text-rose-500">*</span>
              </label>
              <span className="text-xs text-slate-500">
                Professeurs, directeurs, mentors ou collaborateurs pouvant appuyer votre sérieux et engagement.
              </span>
            </div>
            <button 
              type="button" 
              onClick={() => appendRef({ name: '', contact: '', relation: '' })} 
              className="text-xs sm:text-sm inline-flex items-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-brand-green border border-emerald-200/80 px-3.5 py-2 rounded-xl font-bold transition-all self-start sm:self-auto shadow-2xs shrink-0"
            >
              <Plus size={16} /> Ajouter une référence
            </button>
          </div>
          
          {refFields.map((field, index) => (
            <div key={field.id} className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-slate-50/80 border border-slate-200/80 rounded-2xl relative shadow-2xs">
              <InputField label="Nom de la référence" name={`references.${index}.name`} required error={errors?.references?.[index]?.name} placeholder="Ex: Prof. Luxene Joseph" />
              <InputField label="Contact (Tél ou Email)" name={`references.${index}.contact`} required error={errors?.references?.[index]?.contact} placeholder="+509 XXXX XXXX" />
              <InputField label="Lien professionnel / Relation" name={`references.${index}.relation`} required error={errors?.references?.[index]?.relation} placeholder="Ex: Directeur d'établissement, Recteur..." />
              {index > 0 && (
                <button 
                  type="button" 
                  onClick={() => removeRef(index)} 
                  title="Supprimer cette référence"
                  className="absolute -right-2 sm:-right-3 -top-2 sm:-top-3 w-8 h-8 bg-rose-100 text-rose-700 rounded-full flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all shadow-md border border-rose-200"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          ))}
          {errors.references && <p className="text-xs font-medium text-rose-500">{errors.references.message}</p>}
        </div>
      </section>

      {/* =====================================================================
          ÉTAPE 08 : CONSENTEMENT ET CERTIFICATION SUR L'HONNEUR
          ===================================================================== */}
      <section className="space-y-4 pt-6 border-t border-slate-200">
        <label className="flex items-start gap-3.5 cursor-pointer group">
          <input type="checkbox" {...register('consentData')} className="mt-1 w-4 h-4 rounded text-brand-green focus:ring-brand-green shrink-0" />
          <span className="text-xs sm:text-sm text-slate-700 leading-relaxed group-hover:text-slate-950 transition-colors">
            Je consens au traitement de mes informations personnelles par la <strong>Blessed Wing Association (BWA)</strong> dans le cadre exclusif de ma candidature au noyau fondateur. Je note qu&apos;aucun document financier ou numéro fiscal n&apos;est collecté à ce stade. <span className="text-rose-500">*</span>
          </span>
        </label>
        {errors.consentData && <p className="text-xs font-medium text-rose-500 ml-7">{errors.consentData.message}</p>}

        <label className="flex items-start gap-3.5 cursor-pointer group">
          <input type="checkbox" {...register('certifyExact')} className="mt-1 w-4 h-4 rounded text-brand-green focus:ring-brand-green shrink-0" />
          <span className="text-xs sm:text-sm text-slate-700 leading-relaxed group-hover:text-slate-950 transition-colors">
            Je certifie sur l&apos;honneur la véracité des informations renseignées et mon adhésion aux valeurs de solidarité, de probité et d&apos;excellence de BWA en Haïti. <span className="text-rose-500">*</span>
          </span>
        </label>
        {errors.certifyExact && <p className="text-xs font-medium text-rose-500 ml-7">{errors.certifyExact.message}</p>}
      </section>

      {/* Bouton de Soumission */}
      <div className="pt-6 flex flex-col sm:flex-row sm:justify-end border-t border-slate-100 items-center gap-4">
        {fileError && (
          <div className="flex-1 p-3.5 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs sm:text-sm font-semibold shadow-2xs">
            {fileError}
          </div>
        )}
        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-brand-green hover:bg-emerald-700 text-white text-base sm:text-lg font-black py-4 px-12 rounded-2xl transition-all shadow-xl hover:shadow-2xl hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:pointer-events-none"
        >
          {isSubmitting ? (
            <><Loader2 size={22} className="animate-spin" /> Transmission en cours...</>
          ) : (
            'Soumettre ma Candidature Fondatrice'
          )}
        </button>
      </div>

    </form>
  )
}
