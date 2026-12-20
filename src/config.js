// Coordonnées et données du centre (identiques dans toutes les langues).
// Les textes traduits sont dans src/i18n.js.

export const centre = {
  name: 'Fourti School Formation',
  phones: ['+216 98 220 520', '+216 98 280 100'],
  email: 'contact@fourtyschool.com',
  address: '36 Rue Arbi Kabadi, Omran, Franceville, Tunis',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=36+Rue+Arbi+Kabadi+Omran+Franceville+Tunis',
  // Lien vers la plateforme d'éducation en ligne (à mettre à jour)
  platformUrl: 'https://plateforme.fourtyschool.com',
  // Optionnel : URL d'un service de formulaire (Formspree, Getform…).
  // Laisser vide pour ouvrir l'application e-mail du visiteur.
  formEndpoint: '',
}

// Langues proposées, dans l'ordre du sélecteur
export const languages = [
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
  { code: 'zh', label: '中文', short: '中', dir: 'ltr' },
]

// Formations : l'id fait le lien avec les noms traduits dans i18n.js
// icon : nom d'une icône déclarée dans src/icons.js
export const formations = [
  { id: 'achats', icon: 'Handshake' },
  { id: 'assurances', icon: 'Umbrella' },
  { id: 'fibre', icon: 'Cable' },
  { id: 'compta', icon: 'Calculator' },
  { id: 'devperso', icon: 'Mountain' },
  { id: 'langues', icon: 'Languages' },
  { id: 'qualite', icon: 'BadgeCheck' },
  { id: 'sst', icon: 'HardHat' },
  { id: 'ia', icon: 'BrainCircuit' },
]

export const techDomains = [
  { id: 'info', icon: 'Monitor' },
  { id: 'dev', icon: 'CodeXml' },
  { id: 'reseaux', icon: 'Network' },
  { id: 'cyber', icon: 'ShieldCheck' },
]

export const strengths = [
  { id: 'expertise', icon: 'Trophy' },
  { id: 'formateurs', icon: 'Users' },
  { id: 'methodes', icon: 'Cog' },
  { id: 'accompagnement', icon: 'HeartHandshake' },
]
