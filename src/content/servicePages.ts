import type { ServiceCategory } from './categories';
export type ServicePageContent = {
  path: string;
  navLabel: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  category: ServiceCategory;
  action: string;
  summary: string;
  related: ServiceCategory[];
  price: string;
  priceNote: string;
  remote: boolean;
  sections: {
    id?: string;
    title: string;
    text: string;
    bullets?: string[];
    link?: { to: string; label: string };
  }[];
  steps: { title: string; text: string }[];
  questions: { question: string; answer: string }[];
};

export const servicePages: ServicePageContent[] = [
  {
    path: '/depannage-informatique',
    navLabel: 'Dépannage informatique',
    title: 'Dépannage informatique et réparation de PC',
    metaTitle: 'Réparation PC à domicile autour de Corbeny et Guignicourt | Mon Coin PC',
    metaDescription:
      'Dépannage informatique à domicile à Guignicourt (Villeneuve-sur-Aisne) et autour de Corbeny. Diagnostic offert si vous me confiez la réparation.',
    intro:
      'Votre PC fixe ou portable ne démarre plus ? Je me déplace à domicile sur rendez-vous, notamment à Corbeny, Pontavert et Guignicourt (Villeneuve-sur-Aisne). Vous pouvez aussi déposer votre PC à La Ville-aux-Bois-lès-Pontavert après avoir convenu d’un créneau.',
    category: 'Reparation',
    summary:
      'Réparation à partir de 30 €, hors pièces et licences. Si vous me confiez la réparation, le diagnostic est offert.',
    related: ['Maintenance', 'Donnees'],
    action: 'Décrire ma panne',
    price: 'À partir de 30 €',
    priceNote:
      'Tarif de départ pour la réparation, hors pièces et licences éventuelles. Le montant est confirmé avant votre accord.',
    remote: true,
    sections: [
      {
        title: 'Les problèmes pour lesquels me contacter',
        link: {
          to: '/recuperation-donnees',
          label: 'Votre PC ne démarre plus ? Comment récupérer vos photos et documents',
        },
        text: 'Vous n’avez pas besoin de connaître le nom de la panne. Décrivez ce que vous voyez, ce qui a changé et le modèle de votre ordinateur, si vous le connaissez.',
        bullets: [
          'Ordinateur fixe ou portable qui ne démarre plus, se bloque ou affiche des erreurs.',
          'PC lent, applications difficiles à utiliser ou problèmes de configuration.',
          'Surchauffe, ventilateurs bruyants ou besoin de nettoyage et d’entretien.',
          'Virus, logiciels indésirables, installation ou réinstallation du système.',
        ],
      },
      {
        id: 'assistance-distance',
        title: 'Assistance informatique à distance partout en France',
        link: {
          to: '/contact?category=Assistance#devis',
          label: 'Demander une assistance à distance',
        },
        text: 'Votre PC démarre et vous avez accès à Internet ? À la maison ou au travail, je peux vous guider pour configurer une messagerie ou résoudre un problème logiciel. Si la panne bloque votre activité, précisez la tâche concernée et le message affiché.',
        bullets: [
          'Nous vérifions ensemble si le problème peut se résoudre à distance et convenons du tarif avant de commencer.',
          'Un écran noir au démarrage ou un composant à remplacer nécessite généralement un examen du PC. Dans mon secteur, nous organisons alors un rendez-vous à domicile ou un dépôt.',
        ],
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
        question: 'Dépannage à domicile, dépôt ou assistance à distance ?',
        answer:
          'Si le problème concerne votre imprimante ou votre connexion à la maison, un essai sur place est souvent utile. Pour un PC qui ne démarre plus, nous pouvons organiser un dépôt. Si Internet fonctionne et que seul un logiciel pose problème, je vérifie avec vous si une aide à distance suffit.',
      },
    ],
  },
  {
    path: '/cours-informatique',
    navLabel: 'Cours informatiques',
    title: 'Cours informatiques à domicile ou à distance',
    metaTitle: 'Cours informatiques à domicile près de Guignicourt | Mon Coin PC',
    metaDescription:
      'Apprenez à utiliser votre ordinateur à votre rythme. Cours individuels chez vous près de Guignicourt et de Corbeny ou à distance partout en France.',
    intro:
      'Vous voulez retrouver vos photos, envoyer une pièce jointe ou connecter une imprimante ? Je vous guide sur votre ordinateur, chez vous à Guignicourt (Villeneuve-sur-Aisne), à Corbeny et dans les environs, ou à distance partout en France.',
    category: 'Formation',
    summary: 'Cours individuels sur devis, tarif convenu avant la séance.',
    related: ['Assemblage', 'Reparation'],
    action: 'Parler de ce que je veux apprendre',
    price: 'Sur devis',
    priceNote:
      'Le sujet, le déroulement, la durée et le tarif sont convenus ensemble avant le rendez-vous, selon votre besoin et votre niveau.',
    remote: true,
    sections: [
      {
        title: 'Comment se passe un premier cours ?',
        text: 'Prenons un exemple. Vous voulez envoyer une photo par e-mail. Ensemble, on retrouve la photo, on la joint au message et on vérifie l’envoi. Puis vous recommencez avec une autre photo, à votre rythme. Voici d’autres sujets possibles.',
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
        link: { to: '/montage-pc#montage-accompagne', label: 'Apprendre à monter son PC chez soi' },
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
      'Montage de PC gamer ou de bureau près de Guignicourt et de Corbeny dès 90 € hors pièces et licences. Montage accompagné à domicile sur devis.',
    intro:
      'Vous cherchez un PC pour jouer ou travailler ? Je choisis les composants avec vous et je monte votre PC. Si vous préférez apprendre à l’assembler, je vous guide chez vous, notamment à Guignicourt, Berry-au-Bac et Cormicy.',
    category: 'Assemblage',
    summary: 'Assemblage à partir de 90 €, hors pièces et licences.',
    related: ['Ordinateurs', 'Maintenance'],
    action: 'Demander un assemblage sur mesure',
    price: 'À partir de 90 €',
    priceNote:
      'Pour l’assemblage réalisé pour vous, hors composants et licences éventuelles. Le montage accompagné est sur devis.',
    remote: false,
    sections: [
      {
        title: 'Un ordinateur construit autour de vos besoins',
        link: {
          to: '/vente-ordinateurs',
          label: 'Comparer avec un PC neuf ou reconditionné sur commande',
        },
        text: 'Quel est votre budget total, montage compris ? Pour un PC gamer, donnez-moi le nom de vos jeux et la référence de votre écran si vous la connaissez. Pour travailler, indiquez vos logiciels. Nous vérifions aussi les pièces que vous pouvez réutiliser.',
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
  {
    path: '/vente-ordinateurs',
    category: 'Ordinateurs',
    related: ['Assemblage', 'Donnees'],
    navLabel: 'PC neufs et reconditionnés',
    title: 'Vente de PC neufs et reconditionnés sur commande',
    metaTitle: 'PC neufs et reconditionnés près de Corbeny | Mon Coin PC',
    metaDescription:
      'Besoin d’un PC fixe ou portable près de Corbeny ? Je recherche un ordinateur neuf ou reconditionné selon vos usages et votre budget, sur commande et sur rendez-vous.',
    intro:
      'Vous cherchez un ordinateur portable reconditionné pour les cours ou un PC neuf pour votre activité ? Sur rendez-vous, je recherche le matériel adapté à vos logiciels, à vos habitudes et à votre budget.',
    action: 'Décrire le PC que je cherche',
    summary: 'Vente sur commande uniquement, sans boutique physique.',
    price: 'Sur devis',
    priceNote:
      'Précisez si le budget doit aussi couvrir un écran, des logiciels ou le transfert de vos documents. Nous distinguons le prix du matériel et les services souhaités.',
    remote: false,
    sections: [
      {
        title: 'Neuf ou reconditionné, comment choisir ?',
        link: {
          to: '/cours-informatique',
          label: 'Être accompagné pour prendre en main mon nouveau PC',
        },
        text: 'Pour les démarches en ligne et la bureautique, un modèle reconditionné peut suffire. Pour du montage vidéo ou des jeux, partons du nom des logiciels et des jeux utilisés. Leurs exigences comptent davantage que la seule mention « PC puissant ».',
      },
      {
        title: 'Les détails qui changent le choix',
        link: {
          to: '/services#Upgrade',
          label: 'Voir les améliorations possibles sur votre PC actuel',
        },
        text: 'Où allez-vous utiliser votre ordinateur ?',
        bullets: [
          'Dans les transports, le poids et l’autonomie comptent. Pour un portable reconditionné, renseignez-vous sur l’état de la batterie.',
          'Au bureau, la taille du texte, le confort du clavier et la possibilité de brancher votre écran peuvent être prioritaires.',
          'Si votre ordinateur fonctionne encore, indiquez ce qui vous gêne. Une amélioration peut suffire.',
        ],
      },
    ],
    steps: [
      {
        title: 'Vous indiquez vos priorités',
        text: 'Fixe ou portable, usages, budget global et matériel à conserver, même si vous hésitez encore.',
      },
      {
        title: 'Je recherche une configuration',
        text: 'Je vous explique ce que le modèle envisagé permet de faire et les compromis éventuels.',
      },
      {
        title: 'Vous décidez avant la commande',
        text: 'Nous reprenons ensemble le devis et les modalités de remise du PC sur rendez-vous.',
      },
    ],
    questions: [
      {
        question: 'Puis-je venir voir des ordinateurs en magasin ?',
        answer:
          'Je travaille sans magasin ni rayon de démonstration. La recherche se fait sur rendez-vous et la vente sur commande.',
      },
      {
        question: 'Puis-je garder mon écran et mon imprimante ?',
        answer:
          'Donnez-moi leurs références pour vérifier les branchements et la compatibilité avec le système envisagé.',
      },
      {
        question: 'Mes fichiers seront-ils transférés ?',
        answer:
          'Signalez les documents à reprendre dès la demande de devis pour prévoir le transfert depuis votre ancien ordinateur.',
      },
    ],
  },
  {
    path: '/installation-cameras',
    category: 'Cameras',
    related: ['Formation', 'Reparation'],
    navLabel: 'Caméras de surveillance',
    title: 'Installation et configuration de caméras de surveillance',
    metaTitle: 'Installation de caméras de surveillance dans l’Aisne | Mon Coin PC',
    metaDescription:
      'Vous souhaitez surveiller une entrée ou un local près de Guignicourt ? Installation, connexion et réglage de vos caméras sur rendez-vous.',
    intro:
      'Pour une maison ou un local professionnel, commençons par la zone à voir. Je vous aide à choisir l’emplacement et à configurer vos caméras connectées sur place.',
    action: 'Décrire mon installation',
    summary:
      'Nous vérifions les contraintes de votre logement ou de vos locaux avant de choisir le matériel.',
    price: 'Sur devis',
    priceNote:
      'Le nombre de caméras, leur accessibilité, la connexion et le matériel déjà disponible permettent de préciser le devis.',
    remote: false,
    sections: [
      {
        title: 'Une image utile depuis votre téléphone',
        text: 'Pour voir une entrée, le premier point à vérifier est le cadrage. Précisez ce que vous souhaitez distinguer, de jour ou de nuit. Nous pouvons ensuite régler les notifications pour limiter les alertes inutiles.',
      },
      {
        title: 'Que vérifier avant le rendez-vous ?',
        link: {
          to: '/contact?category=Cameras#devis',
          label: 'Vérifier la compatibilité de ma caméra',
        },
        text: 'Quelques indications suffisent pour étudier la faisabilité.',
        bullets: [
          'La caméra sera-t-elle à l’intérieur ou à l’extérieur, près d’une prise ou loin de toute alimentation ?',
          'Pour une caméra Wi-Fi, votre téléphone capte-t-il le réseau à cet emplacement ?',
          'Avez-vous déjà une caméra ou une application à conserver ? Précisez la référence, sans envoyer vos codes d’accès.',
        ],
      },
    ],
    steps: [
      {
        title: 'Définir le champ de vision',
        text: 'Nous identifions la zone utile et les contraintes de fixation.',
      },
      {
        title: 'Installer et connecter',
        text: 'Après accord sur le devis, je mets en place le matériel retenu et configure la connexion.',
      },
      {
        title: 'Essayer ensemble',
        text: 'Nous contrôlons l’image et les alertes depuis votre appareil. Je vous montre comment retrouver les réglages.',
      },
    ],
    questions: [
      {
        question: 'Une caméra solaire convient-elle partout ?',
        answer:
          'Cela dépend de l’exposition et du modèle. Pour une caméra solaire Tapo, par exemple, il faut étudier où le panneau peut recevoir assez de lumière.',
      },
      {
        question: 'Pouvez-vous configurer une caméra déjà achetée ?',
        answer:
          'Indiquez sa marque et sa référence pour que je vérifie sa compatibilité avant le déplacement.',
      },
      {
        question: 'Faut-il un abonnement pour enregistrer ?',
        answer:
          'Les options varient selon le modèle. Si vous préférez conserver les vidéos sur place, indiquons-le avant le choix du matériel.',
      },
    ],
  },
  {
    path: '/recuperation-donnees',
    category: 'Donnees',
    related: ['Reparation', 'Ordinateurs'],
    navLabel: 'Récupération de données',
    title: 'Récupération de données, transfert et sauvegarde',
    metaTitle: 'Récupération de données près de Pontavert | Mon Coin PC',
    metaDescription:
      'Fichiers effacés, PC en panne ou changement d’ordinateur ? Je vérifie les possibilités de récupération et de transfert près de Pontavert.',
    intro:
      'Vos photos ont disparu ou votre PC ne démarre plus ? Évitez d’installer un logiciel de récupération ou de copier de nouveaux fichiers sur le disque concerné. Contactez-moi pour faire le point.',
    action: 'Expliquer ce qui est arrivé',
    summary:
      'Les possibilités de récupération dépendent de l’état du support. Aucun résultat ne peut être garanti.',
    price: 'À partir de 40 €',
    priceNote:
      'Tarif de départ du service données et sauvegarde. Le coût de la tentative de récupération est à préciser avant votre accord, selon le problème et le support.',
    remote: false,
    sections: [
      {
        title: 'Vos fichiers sont-ils encore accessibles ?',
        link: {
          to: '/depannage-informatique',
          label: 'Faire diagnostiquer un ordinateur en panne',
        },
        text: 'Un ordinateur en panne ne signifie pas forcément que vos documents sont perdus. Précisez si le disque est reconnu et si vous voyez un message particulier.',
        bullets: [
          'Si des fichiers ont disparu ou si le disque est illisible, nous étudions les possibilités de récupération.',
          'Si votre ancien PC est utilisable, nous pouvons organiser le transfert vers le nouveau.',
          'Si vos documents importants sont conservés à un seul endroit, nous préparons une copie séparée.',
        ],
      },
      {
        title: 'Que préparer pour le premier échange ?',
        text: 'Indiquez le type de support, ce qui s’est passé juste avant la perte et les dossiers prioritaires. Si vous avez une ancienne sauvegarde, précisez sa date approximative. Inutile de transmettre vos documents personnels dans le formulaire.',
      },
    ],
    steps: [
      {
        title: 'Identifier les priorités',
        text: 'Photos, factures ou dossiers professionnels, vous précisez ce qui compte le plus.',
      },
      {
        title: 'Évaluer les possibilités',
        text: 'Je vous expose les limites, la méthode envisagée et le prix avant de poursuivre.',
      },
      {
        title: 'Vérifier les copies',
        text: 'Si les fichiers sont accessibles, nous vérifions ensemble que vous pouvez ouvrir les documents prioritaires sur le support de destination.',
      },
    ],
    questions: [
      {
        question: 'Windows propose de formater le disque. Que faire ?',
        answer:
          'Si vous cherchez à récupérer des documents, annulez le formatage et indiquez-moi le message exact.',
      },
      {
        question: 'Mon disque fait un bruit inhabituel. Dois-je réessayer ?',
        answer:
          'Éteignez-le et évitez les redémarrages répétés. Un support physiquement endommagé peut nécessiter un spécialiste.',
      },
      {
        question: 'Un transfert suffit-il comme sauvegarde ?',
        answer:
          'Si vous effacez ensuite la seule autre copie, vous ne disposez plus de sauvegarde. Pensez à conserver une copie indépendante.',
      },
    ],
  },
  {
    path: '/entretien-optimisation',
    category: 'Maintenance',
    related: ['Reparation', 'Assemblage'],
    navLabel: 'Entretien et optimisation',
    title: 'Nettoyage et optimisation de PC fixes et portables',
    metaTitle: 'Nettoyage et optimisation PC près de Corbeny | Mon Coin PC',
    metaDescription:
      'PC lent ou bruyant, ventilateur qui tourne en continu ? Nettoyage, contrôle du refroidissement et optimisation du démarrage sur rendez-vous dans l’Aisne.',
    intro:
      'Votre ordinateur chauffe, souffle fort ou met longtemps à démarrer ? Je vérifie ce qui le ralentit pour distinguer un besoin de nettoyage, un réglage logiciel et une panne.',
    action: 'Décrire les symptômes',
    summary: 'Nettoyage et maintenance à partir de 50 €, hors pièces et licences.',
    price: 'À partir de 50 €',
    priceNote:
      'Le devis précise les opérations utiles. Si une mise à niveau est envisagée, nous précisons le coût du matériel et de son installation avant votre accord.',
    remote: false,
    sections: [
      {
        title: 'Quand le ventilateur devient bruyant',
        link: {
          to: '/depannage-informatique',
          label: 'Mon PC ne démarre plus : voir le dépannage',
        },
        text: 'Un ventilateur qui accélère pendant un jeu peut simplement suivre la charge du PC. S’il reste bruyant au repos, indiquez depuis quand et dans quelles conditions. Je vérifie la ventilation et l’encrassement avant de proposer un dépoussiérage ou un remplacement de pâte thermique.',
      },
      {
        title: 'Quand le PC manque de réactivité',
        link: { to: '/services#Upgrade', label: 'Voir les options de mémoire et de stockage' },
        text: 'Repérez le moment où le ralentissement apparaît.',
        bullets: [
          'Au démarrage, nous examinons les programmes qui se lancent automatiquement.',
          'Avec plusieurs applications ouvertes, je vérifie notamment la mémoire disponible.',
          'Si le disque est presque plein, nous identifions les fichiers à conserver avant de libérer de l’espace.',
        ],
      },
    ],
    steps: [
      {
        title: 'Reproduire le ralentissement',
        text: 'Indiquez les applications utilisées et les changements récents.',
      },
      {
        title: 'Choisir les opérations utiles',
        text: 'Nous convenons du nettoyage ou des réglages et du montant avant intervention.',
      },
      {
        title: 'Comparer dans vos conditions',
        text: 'Nous reprenons la tâche qui posait problème pour vérifier le résultat.',
      },
    ],
    questions: [
      {
        question: 'Faut-il systématiquement changer la pâte thermique ?',
        answer: 'Non, cela dépend du modèle et du refroidissement constaté.',
      },
      {
        question: 'Est-ce possible à distance ?',
        answer:
          'Certains réglages logiciels peuvent se faire à distance. Le dépoussiérage exige d’avoir le PC sur place.',
      },
      {
        question: 'Dois-je remplacer mon ordinateur ?',
        answer:
          'Pas forcément. Si l’entretien ne suffit pas, nous pouvons comparer le coût d’une amélioration, comme un disque SSD, à celui d’un autre ordinateur.',
      },
    ],
  },
];
