export const categories = {
  Autre: {
    label: 'Je ne sais pas — conseillez-moi',
    shortLabel: 'Je ne sais pas encore',
    example:
      'Ex. : indiquez votre appareil et ce que vous souhaitez réparer, installer ou améliorer.',
  },
  Reparation: {
    label: 'Réparation PC',
    example: 'Ex. : mon PC s’allume mais l’écran reste noir depuis ce matin.',
  },
  Assistance: {
    label: 'Assistance informatique à distance',
    shortLabel: 'Assistance à distance',
    example:
      'Ex. : je ne peux plus envoyer d’e-mails depuis mon PC de travail. Internet fonctionne. Le message affiché est…',
    detail:
      'Précisez le logiciel concerné et ce qui vous bloque. Ne transmettez aucun mot de passe ni document confidentiel.',
  },
  Ordinateurs: {
    label: 'Achat de PC neuf ou reconditionné',
    shortLabel: 'Achat de PC',
    example:
      'Ex. : je cherche un portable pour travailler et faire des visioconférences. Mon budget est de…',
    detail:
      'Sur commande et sur rendez-vous. Indiquez vos usages, votre budget et si vous préférez du neuf ou du reconditionné.',
  },
  Assemblage: {
    label: 'Assemblage sur mesure',
    example: 'Ex. : je souhaite un PC pour jouer et travailler. Mon budget est de…',
    detail:
      'Précisez votre budget total, les jeux ou logiciels utilisés et le matériel que vous possédez déjà.',
  },
  MontageAccompagne: {
    label: 'Montage de PC accompagné',
    shortLabel: 'Montage accompagné',
    example:
      'Ex. : je souhaite monter mon premier PC avec vous, chez moi. J’ai déjà les composants / j’ai besoin de conseils pour les choisir.',
    detail:
      'Montage ensemble chez vous. Précisez votre projet et si vous avez déjà les composants ; nous convenons du déroulement et du tarif avant la séance. Pièces en supplément.',
  },
  Formation: {
    label: 'Cours et accompagnement informatique',
    shortLabel: 'Cours informatiques',
    example:
      'Ex. : je voudrais apprendre à utiliser mes e-mails ou mieux comprendre mon PC. Je préfère un cours à domicile / à distance.',
    detail:
      'Cours individuels chez vous ou à distance. Indiquez ce que vous souhaitez apprendre et votre niveau ; nous définissons le contenu et le tarif ensemble.',
  },
  Upgrade: {
    label: 'Amélioration du PC',
    example: 'Ex. : mon PC est lent au démarrage. Je voudrais le rendre plus rapide.',
  },
  Maintenance: {
    label: 'Maintenance et nettoyage',
    shortLabel: 'Entretien du PC',
    example: 'Ex. : mon ordinateur chauffe et le ventilateur est devenu bruyant.',
  },
  Installation: {
    label: 'Installation ou migration de Windows ou Linux',
    shortLabel: 'Windows ou Linux',
    example: 'Ex. : je souhaite réinstaller Windows sur mon PC. J’ai des fichiers à conserver.',
  },
  Composants: {
    label: 'Vente et installation de composants',
    shortLabel: 'Composants PC',
    example: 'Ex. : je cherche un disque plus rapide, compatible avec mon ordinateur.',
  },
  Peripheriques: {
    label: 'Imprimantes et accessoires',
    shortLabel: 'Imprimante, accessoires',
    example: 'Ex. : je voudrais connecter mon imprimante au Wi-Fi et à mon ordinateur.',
  },
  Donnees: {
    label: 'Récupération et sauvegarde de données',
    shortLabel: 'Données et sauvegarde',
    example: 'Ex. : mon disque externe ne s’affiche plus. Je voudrais récupérer mes photos.',
    detail:
      'Précisez le support concerné et les fichiers à retrouver ou à transférer. N’envoyez pas vos fichiers personnels.',
  },
  Consoles: {
    label: 'Entretien de console',
    example: 'Ex. : ma console chauffe et fait beaucoup de bruit. Son modèle est…',
  },
  Mobiles: {
    label: 'Téléphone ou tablette',
    example: 'Ex. : indiquez le modèle du téléphone ou de la tablette et le problème rencontré.',
  },
  Electronique: {
    label: 'Réparation électronique simple',
    shortLabel: 'Réparation électronique',
    example: 'Ex. : indiquez le type d’appareil, son modèle et la panne constatée.',
  },
  Cameras: {
    label: 'Installation de caméras',
    example:
      'Ex. : je souhaite installer deux caméras extérieures. Le Wi-Fi est disponible près de l’entrée.',
  },
};
export type Category = keyof typeof categories;
export type ServiceCategory = Exclude<Category, 'Autre' | 'Assistance'>;
export function getCategory(value: string | null): Category {
  return value && Object.prototype.hasOwnProperty.call(categories, value)
    ? (value as Category)
    : 'Autre';
}
