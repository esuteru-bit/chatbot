// BrightNest Services — Configuration du chatbot

const SERVICES = [
  {
    id: 'nettoyage_domicile',
    label: '🏠 Nettoyage domicile',
    prix: 'dès 25€/h',
    detail: 'Nettoyage complet ou partiel de votre appartement ou maison par des intervenants professionnels.',
    keywords: ['nettoyage', 'menage', 'ménage', 'maison', 'appartement', 'domicile', 'nettoyer', 'propre', 'chambre', 'cuisine', 'salle de bain'],
  },
  {
    id: 'nettoyage_bureau',
    label: '🏢 Nettoyage bureaux',
    prix: 'dès 22€/h',
    detail: 'Entretien régulier de vos espaces professionnels, adapté à vos horaires de travail.',
    keywords: ['bureau', 'entreprise', 'professionnel', 'locaux', 'commercial', 'open space', 'bureaux', 'societe', 'société'],
  },
  {
    id: 'repassage',
    label: '👔 Repassage',
    prix: 'dès 20€/h',
    detail: 'Service de repassage soigné à votre domicile, pour un linge impeccable.',
    keywords: ['repasser', 'repassage', 'linge', 'chemise', 'vetement', 'vêtement', 'fer'],
  },
  {
    id: 'jardinage',
    label: '🌿 Jardinage',
    prix: 'dès 28€/h',
    detail: 'Tonte, taille, débroussaillage et entretien complet de votre jardin.',
    keywords: ['jardin', 'jardinage', 'pelouse', 'taille', 'haie', 'gazon', 'tondre', 'plante', 'terrasse', 'exterieur', 'extérieur'],
  },
  {
    id: 'conciergerie',
    label: '🗝️ Conciergerie',
    prix: 'sur devis',
    detail: 'Gestion complète de votre bien : accueil locataires, ménage entre séjours, remise de clés.',
    keywords: ['conciergerie', 'gestion', 'airbnb', 'location', 'cle', 'clé', 'logement', 'locataire', 'sejour', 'séjour'],
  },
];

const FAQ_PATTERNS = [
  { pattern: /prix|tarif|co.t|combien|cher/i, key: 'prix' },
  { pattern: /zone|secteur|ville|adresse|p.rim.tre|couvre/i, key: 'zone' },
  { pattern: /garantie|satisfait|rembours|qualit/i, key: 'garantie' },
  { pattern: /d.lai|rapide|vite|urgent|disponib/i, key: 'delai' },
  { pattern: /contact|t.l.phone|appel|joindre|num.ro/i, key: 'contact' },
  { pattern: /paiement|payer|virement|ch.que|carte/i, key: 'paiement' },
  { pattern: /assur|responsabilit|confiance|v.rifi/i, key: 'assurance' },
  { pattern: /devis|estimation|gratuit/i, key: 'devis' },
];

const FAQ_RESPONSES = {
  prix: "Nos tarifs commencent à **20€/h** selon le service.\nNous proposons aussi des **forfaits mensuels avec -10%** 💡\n\nSouhaitez-vous un devis gratuit personnalisé ?",
  zone: "Nous intervenons dans toute **l'Île-de-France** et ses alentours 📍\nQuelle est votre ville ?",
  garantie: "**Satisfaction 100% garantie** ✅\nNos intervenants sont tous vérifiés, assurés et formés. En cas de problème, nous revenons gratuitement.",
  delai: "Intervention possible sous **24 à 48h** ⚡\nPour les urgences, nous faisons le maximum pour intervenir le jour même. Quelles sont vos disponibilités ?",
  contact: "📞 **01 XX XX XX XX** (lun–sam, 8h–20h)\n✉️ contact@brightnestservices.fr\n\nOu continuez ici, je vous aide !",
  paiement: "Nous acceptons **carte bancaire, virement et chèque** 💳\nLes abonnements mensuels bénéficient d'une réduction de **-10%** !",
  assurance: "Tous nos intervenants sont **assurés en responsabilité civile** et ont subi un contrôle d'antécédents 🛡️\nVotre domicile est entre de bonnes mains.",
  devis: "Super ! Pour votre **devis gratuit**, j'ai juste besoin de quelques infos.\n\nQuel est votre **prénom et nom** ?",
};

const GREETINGS_PATTERN = /^(bonjour|bonsoir|salut|coucou|hello|hi|hey|bjr|bsr)/i;
const THANKS_PATTERN = /merci|super|parfait|g.nial|nickel|top|excellent|impeccable/i;
const YES_PATTERN = /^(oui|yes|ok|d.accord|parfait|exactement|bien s.r|volontiers|je veux|je voudrais|allons.y|avec plaisir)/i;
const NO_PATTERN = /^(non|no|pas maintenant|plus tard|pas vraiment|nan)/i;

const FALLBACK_MESSAGES = [
  "Je ne suis pas sûr de comprendre 😊 Souhaitez-vous un **devis gratuit** ou des infos sur nos services ?",
  "Laissez-moi vous aider ! Je peux vous renseigner sur le **nettoyage**, le **repassage**, le **jardinage** ou la **conciergerie**.",
  "Choisissez simplement un service ci-dessous et je vous guide 👆",
];
