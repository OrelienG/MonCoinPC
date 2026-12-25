import { categories, type ServiceCategory } from './categories';
type Service = {
  title?: string;
  description: string;
  price: string;
  category: ServiceCategory;
  intent: 'repair' | 'improve' | 'install' | 'learn';
  preparation?: string[];
};

const catalog: Service[] = [
  {
    title: 'PC neufs et reconditionnés',
    description:
      'Je recherche un PC fixe ou portable adapté à vos usages et à votre budget. Vente sur commande et sur rendez-vous, sans boutique physique.',
    price: 'Sur devis',
    category: 'Ordinateurs',
    intent: 'improve',
  },
  {
    description:
      'Votre PC ne démarre plus ou affiche un écran noir ? Je recherche la cause de la panne et vous explique les solutions. Aide à distance possible pour un problème logiciel.',
    price: 'À partir de 30 €',
    category: 'Reparation',
    intent: 'repair',
  },
  {
    description:
      'Pour jouer ou travailler, je monte et teste votre PC. Le prix indiqué couvre le montage. Les composants et les licences éventuelles sont en supplément.',
    price: 'À partir de 90 €',
    category: 'Assemblage',
    intent: 'improve',
  },
  {
    description:
      'PC lent ? Plus de mémoire, un stockage plus rapide (SSD) ou une carte graphique adaptée : je vous conseille les améliorations utiles à votre usage.',
    price: 'Sur devis',
    category: 'Upgrade',
    intent: 'improve',
  },
  {
    title: 'Nettoyage et maintenance',
    description:
      'Votre PC chauffe ou ralentit ? Je vérifie la ventilation et le démarrage, puis je vous propose le nettoyage ou les réglages utiles.',
    price: 'À partir de 50 €',
    category: 'Maintenance',
    intent: 'repair',
  },
  {
    title: 'Installation de Windows ou Linux',
    description:
      'Installation, réinstallation ou migration de Windows ou Linux. Nous vérifions les fichiers à conserver et les logiciels à configurer.',
    price: 'À partir de 80 €',
    category: 'Installation',
    intent: 'install',
  },
  {
    title: 'Vente de composants',
    description:
      'Mémoire, stockage, processeur… Je vous aide à choisir des pièces compatibles avec votre PC et peux les installer si besoin.',
    price: 'Sur devis',
    category: 'Composants',
    intent: 'improve',
  },
  {
    description:
      'Installation, configuration et dépannage de vos imprimantes et périphériques : scanner, webcam, clavier, etc.',
    price: 'À partir de 20 €',
    category: 'Peripheriques',
    intent: 'install',
  },

  {
    description:
      'Photos ou documents perdus ? Évitez de copier de nouveaux fichiers sur le disque. La récupération dépend de son état. Je propose aussi la sauvegarde et le transfert.',
    price: 'À partir de 40 €',
    category: 'Donnees',
    intent: 'install',
  },
  {
    title: 'Entretien des consoles',
    description:
      'Nettoyage et entretien de votre Nintendo Switch, PlayStation ou Xbox, avec remplacement de la pâte thermique qui aide à évacuer la chaleur.',
    price: 'À partir de 50 €',
    category: 'Consoles',
    intent: 'repair',
  },
  {
    title: 'Téléphones et tablettes',
    description:
      'Décrivez la panne et le modèle de votre téléphone ou tablette. Je vous confirme si je peux intervenir avant de fixer un rendez-vous.',
    price: 'Sur devis',
    category: 'Mobiles',
    intent: 'repair',
  },
  {
    description:
      'Diagnostic et réparation de petits problèmes électroniques selon l’appareil et la panne. La faisabilité est confirmée avant toute intervention.',
    price: 'Sur devis',
    category: 'Electronique',
    intent: 'repair',
  },
  {
    description:
      'Je vous aide à choisir, installer et configurer vos caméras de surveillance pour votre maison ou votre local professionnel.',
    price: 'Sur devis',
    category: 'Cameras',
    intent: 'install',
  },
  {
    description:
      'Une formation individuelle adaptée à votre niveau, chez vous ou à distance : e-mails, fichiers, photos, imprimante, sécurité et compréhension de votre matériel. Vous pratiquez, je vous guide pas à pas.',
    price: 'Sur devis',
    category: 'Formation',
    intent: 'learn',
    preparation: [
      'Indiquez ce que vous souhaitez apprendre et votre aisance actuelle avec l’informatique.',
      'Choisissez un cours chez vous ou à distance. Pour une séance à distance, prévoyez un ordinateur connecté à Internet.',
      'Nous définissons ensemble le contenu, le déroulement et le tarif avant de fixer le rendez-vous.',
    ],
  },
  {
    description:
      'Vous souhaitez monter votre PC et comprendre chaque étape ? Du choix des composants au premier démarrage, je vous guide pour assembler votre machine ensemble, chez vous. Les pièces sont en supplément.',
    price: 'Sur devis',
    category: 'MontageAccompagne',
    intent: 'learn',
    preparation: [
      'Décrivez les usages prévus et votre budget pour le PC.',
      'Précisez si vous possédez déjà des composants : nous vérifions leur compatibilité avant le montage.',
      'La séance se déroule chez vous. Prévoyez un espace dégagé pour assembler la machine ensemble. Le tarif et les pièces nécessaires sont convenus à l’avance.',
    ],
  },
];

export const services = catalog.map((service) => ({
  ...service,
  title: service.title ?? categories[service.category].label,
}));

export const serviceGroups: { id: Service['intent']; title: string; shortcut: string }[] = [
  { id: 'repair', title: 'Réparer et entretenir', shortcut: 'Dépannage et assistance' },
  { id: 'improve', title: 'Acheter, monter ou améliorer son PC', shortcut: 'Achat et montage' },
  {
    id: 'install',
    title: 'Installations et données',
    shortcut: 'Caméras, installation et données',
  },
  {
    id: 'learn',
    title: 'Cours et accompagnement',
    shortcut: 'Cours et montage accompagné',
  },
];
