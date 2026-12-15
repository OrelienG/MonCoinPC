export type ServicePageContent = {
  path: string;
  navLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  category: string;
  action: string;
  price: string;
  priceNote: string;
  remote: boolean;
  sections: { title: string; text: string; bullets?: string[] }[];
  steps: { title: string; text: string }[];
  questions: { question: string; answer: string }[];
};

export const servicePages: ServicePageContent[] = [
  {
    path: '/depannage-informatique',
    navLabel: 'Dépannage informatique',
    title: 'Dépannage informatique et réparation de PC',
    metaTitle: 'Dépannage et réparation de PC dans l’Aisne | Mon Coin PC',
    metaDescription:
      'PC lent, panne ou surchauffe ? Dépannage informatique autour de La Ville-aux-Bois-lès-Pontavert et aide à distance. Diagnostic et tarif expliqués avant réparation.',
    intro:
      'Votre ordinateur ne démarre plus, devient lent ou chauffe ? Je recherche la cause et vous explique les solutions. À domicile, en dépôt sur rendez-vous ou à distance selon la panne.',
    category: 'Reparation',
    action: 'Décrire ma panne',
    price: 'À partir de 30 €',
    priceNote:
      'Tarif de départ pour la réparation, hors pièces et licences éventuelles. Le montant est confirmé avant votre accord.',
    remote: true,
    sections: [
      {
        title: 'Les problèmes pour lesquels me contacter',
        text: 'Vous n’avez pas besoin de connaître le nom de la panne. Décrivez ce que vous voyez, ce qui a changé et le modèle de votre ordinateur, si vous le connaissez.',
        bullets: [
          'Ordinateur fixe ou portable qui ne démarre plus, se bloque ou affiche des erreurs.',
          'PC lent, applications difficiles à utiliser ou problèmes de configuration.',
          'Surchauffe, ventilateurs bruyants ou besoin de nettoyage et d’entretien.',
          'Virus, logiciels indésirables, installation ou réinstallation du système.',
        ],
      },
      {
        title: 'À domicile, en dépôt ou à distance selon la panne',
        text: 'Une difficulté logicielle peut parfois être traitée à distance, partout en France. Si le matériel doit être examiné, nous convenons d’une intervention à domicile ou d’un dépôt sur rendez-vous. La possibilité de réparer, les éventuelles pièces à remplacer et le coût sont confirmés après diagnostic.',
      },
    ],
    steps: [
      {
        title: 'Vous décrivez le problème',
        text: 'Indiquez les symptômes, votre appareil et vos disponibilités. Signalez aussi les fichiers importants à préserver.',
      },
      {
        title: 'Je pose le diagnostic',
        text: 'Je vous explique la cause identifiée, la solution proposée et son prix. Nous convenons de la suite avant toute réparation.',
      },
      {
        title: 'Je répare et vérifie',
        text: 'Je réalise la prestation acceptée, contrôle le fonctionnement et vous explique ce qui a été fait.',
      },
    ],
    questions: [
      {
        question: 'Le diagnostic est-il gratuit ?',
        answer:
          'Il est offert si vous faites réaliser la prestation. Sinon, le diagnostic coûte 30 € pour la première heure. Si des recherches supplémentaires sont nécessaires, je vous préviens avant de poursuivre : elles sont facturées 45 €/h, uniquement avec votre accord.',
      },
      {
        question: 'Les pièces sont-elles comprises dans le prix ?',
        answer:
          'Non. Les prix couvrent la prestation ; les pièces et licences éventuellement nécessaires sont ajoutées au devis et annoncées avant votre accord.',
      },
      {
        question: 'Puis-je faire réparer mon ordinateur à distance ?',
        answer:
          'Cela dépend du problème. Une assistance à distance est possible pour les difficultés logicielles compatibles, avec une connexion Internet fonctionnelle. Une panne matérielle nécessite généralement un examen sur place ou un dépôt sur rendez-vous.',
      },
    ],
  },
  {
    path: '/cours-informatique',
    navLabel: 'Cours informatiques',
    title: 'Cours informatiques à domicile ou à distance',
    metaTitle: 'Cours informatiques à domicile et à distance | Mon Coin PC',
    metaDescription:
      'Cours informatiques individuels pour débuter ou progresser. À domicile autour de La Ville-aux-Bois-lès-Pontavert ou à distance partout en France. Sur devis.',
    intro:
      'Apprenez à utiliser votre ordinateur et à comprendre votre matériel, à votre rythme. Des cours individuels chez vous ou à distance, pour débuter ou progresser sur les sujets qui vous intéressent.',
    category: 'Formation',
    action: 'Parler de ce que je veux apprendre',
    price: 'Sur devis',
    priceNote:
      'Le sujet, le déroulement, la durée et le tarif sont convenus ensemble avant le rendez-vous, selon votre besoin et votre niveau.',
    remote: true,
    sections: [
      {
        title: 'Une formation adaptée à vos usages',
        text: 'On part de ce que vous voulez réussir à faire, sans programme imposé ni jargon inutile. Vous pratiquez et posez vos questions ; je vous guide pour comprendre les gestes plutôt que les faire à votre place.',
        bullets: [
          'Prendre en main son ordinateur et retrouver ses réglages utiles.',
          'Organiser ses fichiers et ses photos, transférer des documents ou préparer une sauvegarde.',
          'Utiliser les e-mails, les pièces jointes, Internet et son imprimante.',
          'Adopter des réflexes de sécurité : mots de passe et reconnaissance des messages suspects.',
          'Comprendre les composants de son PC et les bases de son entretien.',
        ],
      },
      {
        title: 'À domicile ou à distance : on choisit ensemble',
        text: 'À domicile, nous travaillons avec votre équipement dans votre environnement habituel. À distance, prévoyez un ordinateur connecté à Internet : nous confirmons ensemble que ce format convient au sujet. Si votre objectif est d’assembler un PC avec moi, choisissez plutôt le montage accompagné, réalisé chez vous.',
      },
    ],
    steps: [
      {
        title: 'Vous choisissez votre objectif',
        text: 'Dites-moi ce que vous voulez apprendre, votre aisance actuelle et si vous préférez un cours chez vous ou à distance.',
      },
      {
        title: 'Nous préparons la séance',
        text: 'Nous convenons du contenu, du matériel à prévoir, de la durée et du tarif avant de fixer le rendez-vous.',
      },
      {
        title: 'Vous pratiquez avec mon aide',
        text: 'Nous avançons à votre rythme. Les explications et les exercices portent sur les usages que vous souhaitez maîtriser.',
      },
    ],
    questions: [
      {
        question: 'Les cours conviennent-ils aux débutants ?',
        answer:
          'Oui. Vous pouvez commencer par les bases, même si vous êtes peu à l’aise avec un ordinateur. Les séances s’adaptent aussi aux personnes qui veulent progresser sur un point précis.',
      },
      {
        question: 'Combien coûte un cours informatique ?',
        answer:
          'Les cours sont sur devis : le tarif dépend du besoin et du déroulement convenu. La durée et le prix de la séance sont précisés avant votre accord.',
      },
      {
        question: 'Dois-je me déplacer chez Mon Coin PC ?',
        answer:
          'Les cours ont lieu chez vous ou à distance. Vous utilisez votre matériel pour apprendre dans les conditions de votre usage quotidien.',
      },
    ],
  },
  {
    path: '/montage-pc',
    navLabel: 'Montage de PC',
    title: 'Montage de PC sur mesure ou accompagné',
    metaTitle: 'Montage PC sur mesure ou accompagné dans l’Aisne | Mon Coin PC',
    metaDescription:
      'Un PC adapté à vos usages et à votre budget : assemblage sur mesure ou montage avec vous à domicile. Conseils sur les composants et devis avec Mon Coin PC.',
    intro:
      'Un PC adapté à vos usages et à votre budget. Je peux l’assembler pour vous ou vous guider pour le monter ensemble, chez vous, du choix des composants au premier démarrage.',
    category: 'Assemblage',
    action: 'Demander un assemblage sur mesure',
    price: 'À partir de 90 €',
    priceNote:
      'Pour l’assemblage réalisé pour vous, hors composants et licences éventuelles. Le montage accompagné est sur devis.',
    remote: false,
    sections: [
      {
        title: 'Un ordinateur construit autour de vos besoins',
        text: 'Indiquez vos usages, les logiciels ou les jeux prévus et votre budget. Nous regardons les composants adaptés, leur compatibilité et, si vous possédez déjà des pièces, les possibilités de les réutiliser. Le choix du processeur, de la mémoire, du stockage et de la carte graphique se fait en fonction de votre projet.',
      },
      {
        title: 'Deux façons de monter votre PC',
        text: 'Pour un assemblage sur mesure, vous me confiez le montage : j’assemble et vérifie la machine pour vous. Pour un montage accompagné, vous participez à l’assemblage et je vous explique les étapes, du rôle des composants au premier démarrage. Cette séance pédagogique se déroule chez vous, à un tarif convenu sur devis.',
      },
    ],
    steps: [
      {
        title: 'Nous définissons votre projet',
        text: 'Décrivez vos usages, votre budget et les pièces déjà disponibles. Précisez si vous voulez me confier le montage ou apprendre en participant.',
      },
      {
        title: 'Nous validons les composants et le devis',
        text: 'La compatibilité, les pièces nécessaires, les licences éventuelles et le tarif de la prestation sont précisés avant votre accord.',
      },
      {
        title: 'Nous passons au montage',
        text: 'Je réalise l’assemblage ou vous guide pendant la séance à domicile, puis nous vérifions le premier démarrage et le fonctionnement.',
      },
    ],
    questions: [
      {
        question: 'Puis-je monter mon PC avec vous ?',
        answer:
          'Oui. Le montage accompagné permet d’assembler votre machine avec mon aide et de comprendre les étapes. Il se déroule chez vous. Prévoyez un espace dégagé ; nous convenons du matériel, du déroulement et du prix avant la séance.',
      },
      {
        question: 'Puis-je fournir mes composants ?',
        answer:
          'Oui, indiquez les références des pièces déjà possédées. Nous vérifions leur compatibilité avant le montage et identifions les éventuels éléments manquants.',
      },
      {
        question: 'Les composants sont-ils inclus dans les 90 € ?',
        answer:
          'Non. Les 90 € sont le tarif de départ de la prestation d’assemblage réalisé pour vous. Les composants et licences éventuelles sont en supplément. Le montage accompagné a son propre devis.',
      },
    ],
  },
];
