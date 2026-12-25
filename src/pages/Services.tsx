import { businessId } from '../content/business';
import { PricingTerms } from '../components/PricingTerms';
import { ServiceArea } from '../components/ServiceArea';
import {
  WrenchScrewdriverIcon,
  ComputerDesktopIcon,
  ArrowTrendingUpIcon,
  SparklesIcon,
  CommandLineIcon,
  CubeIcon,
  PrinterIcon,
  CircleStackIcon,
  DevicePhoneMobileIcon,
  BoltIcon,
  VideoCameraIcon,
  AcademicCapIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

type Service = {
  title: string;
  description: string;
  price: string;
  category: string;
  intent: 'repair' | 'improve' | 'install' | 'learn';
  preparation?: string[];
};

const services: Service[] = [
  {
    title: 'PC neufs et reconditionnés',
    description:
      'Je recherche un PC fixe ou portable adapté à vos usages et à votre budget. Vente sur commande et sur rendez-vous, sans boutique physique.',
    price: 'Sur devis',
    category: 'Ordinateurs',
    intent: 'improve',
  },
  {
    title: 'Réparation PC',
    description:
      'Votre PC ne démarre plus ou affiche un écran noir ? Je recherche la cause de la panne et vous explique les solutions. Aide à distance possible pour un problème logiciel.',
    price: 'À partir de 30 €',
    category: 'Reparation',
    intent: 'repair',
  },
  {
    title: 'Assemblage sur mesure',
    description:
      'Pour jouer ou travailler, je monte et teste votre PC. Le prix indiqué couvre le montage. Les composants et les licences éventuelles sont en supplément.',
    price: 'À partir de 90 €',
    category: 'Assemblage',
    intent: 'improve',
  },
  {
    title: 'Amélioration du PC',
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
    title: 'Imprimantes et accessoires',
    description:
      'Installation, configuration et dépannage de vos imprimantes et périphériques : scanner, webcam, clavier, etc.',
    price: 'À partir de 20 €',
    category: 'Peripheriques',
    intent: 'install',
  },

  {
    title: 'Récupération et sauvegarde de données',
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
    title: 'Réparation électronique simple',
    description:
      'Diagnostic et réparation de petits problèmes électroniques selon l’appareil et la panne. La faisabilité est confirmée avant toute intervention.',
    price: 'Sur devis',
    category: 'Electronique',
    intent: 'repair',
  },
  {
    title: 'Installation de caméras',
    description:
      'Je vous aide à choisir, installer et configurer vos caméras de surveillance pour votre maison ou votre local professionnel.',
    price: 'Sur devis',
    category: 'Cameras',
    intent: 'install',
  },
  {
    title: 'Cours et accompagnement informatique',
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
    title: 'Montage de PC accompagné',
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

const detailPaths: Record<string, string> = {
  Ordinateurs: '/vente-ordinateurs',
  Cameras: '/installation-cameras',
  Donnees: '/recuperation-donnees',
  Maintenance: '/entretien-optimisation',
  Reparation: '/depannage-informatique',
  Assemblage: '/montage-pc',
  Formation: '/cours-informatique',
  MontageAccompagne: '/montage-pc#montage-accompagne',
};

const serviceIcons = {
  Ordinateurs: ComputerDesktopIcon,
  Reparation: WrenchScrewdriverIcon,
  Assemblage: ComputerDesktopIcon,
  Upgrade: ArrowTrendingUpIcon,
  Maintenance: SparklesIcon,
  Installation: CommandLineIcon,
  Composants: CubeIcon,
  Peripheriques: PrinterIcon,
  Donnees: CircleStackIcon,
  Consoles: WrenchScrewdriverIcon,
  Mobiles: DevicePhoneMobileIcon,
  Electronique: BoltIcon,
  Cameras: VideoCameraIcon,
  Formation: AcademicCapIcon,
  MontageAccompagne: UserGroupIcon,
};

const serviceGroups: { id: Service['intent']; title: string; shortcut: string }[] = [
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

export const Services = () => (
  <section className="page-surface px-4 py-8 sm:py-10 md:py-12">
    <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': businessId,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services et tarifs',
          itemListElement: services.map(({ title, category, description }) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: title,
              description,
              provider: { '@id': businessId },
              url: 'https://moncoinpc.fr' + (detailPaths[category] ?? '/services#' + category),
            },
          })),
        },
      })}
    </script>
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto mb-8 max-w-3xl text-center">
        <h1 className="text-4xl font-bold text-dark sm:text-5xl">Services et tarifs</h1>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-subtle sm:text-lg">
          Dépannage, vente et montage de PC, caméras et cours informatiques. Le tarif est confirmé
          avant votre accord.
        </p>
        <p className="mt-2 text-base leading-relaxed text-subtle">
          <Link
            className="inline-flex min-h-11 items-center underline underline-offset-4 font-medium text-dark"
            to="#pricing-title"
          >
            Diagnostic offert si vous me confiez la réparation. Voir les conditions.
          </Link>
        </p>
      </div>
      <nav
        aria-label="Accès rapide aux services"
        className="mb-6 grid grid-cols-2 gap-x-3 gap-y-1 border-y border-dark/10 py-2 text-sm sm:text-base lg:mb-8 lg:flex lg:justify-center lg:gap-x-7"
      >
        {serviceGroups.map((group) => (
          <Link
            key={group.id}
            to={`#services-${group.id}`}
            className="inline-flex min-h-11 items-center justify-center rounded-md py-2 text-center text-balance font-semibold text-dark underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-subtle"
          >
            {group.shortcut}
          </Link>
        ))}
      </nav>
      <div className="space-y-10 sm:space-y-12">
        {serviceGroups.map((group) => (
          <section key={group.id} aria-labelledby={`services-${group.id}`}>
            <h2
              tabIndex={-1}
              id={`services-${group.id}`}
              className="mb-5 text-2xl font-semibold text-dark"
            >
              {group.title}
            </h2>
            <div
              className={`grid grid-cols-[repeat(auto-fit,minmax(min(100%,22rem),1fr))] gap-5 ${group.id === 'learn' ? 'items-start' : ''}`}
            >
              {services
                .filter((service) => service.intent === group.id)
                .map((service) => {
                  const Icon = serviceIcons[service.category as keyof typeof serviceIcons];
                  return (
                    <article
                      key={service.category}
                      id={service.category}
                      tabIndex={-1}
                      className="flex flex-col rounded-2xl bg-surface p-5 sm:p-6 shadow-[0_8px_24px_rgba(23,36,44,0.08)]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="text-xl font-semibold leading-snug text-dark">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-4 flex-1 text-base leading-relaxed text-subtle">
                        {service.description}
                      </p>
                      {detailPaths[service.category] && (
                        <Link
                          to={detailPaths[service.category]}
                          aria-label={`En savoir plus : ${service.title}`}
                          className="mt-2 inline-flex min-h-11 items-center self-start rounded-md text-sm font-medium text-dark underline underline-offset-4 hover:decoration-primary"
                        >
                          En savoir plus
                        </Link>
                      )}
                      {service.preparation && (
                        <details className="mt-3 text-sm text-subtle">
                          <summary className="min-h-11 cursor-pointer rounded-md py-3 font-semibold text-dark underline decoration-dark/25 underline-offset-4 hover:decoration-primary">
                            Préparer la séance
                          </summary>
                          <ul className="mt-1 list-disc space-y-2 pl-5 leading-relaxed">
                            {service.preparation.map((step) => (
                              <li key={step}>{step}</li>
                            ))}
                          </ul>
                        </details>
                      )}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-dark/8 pt-3">
                        <p className="text-lg font-semibold text-dark">{service.price}</p>
                        <Link
                          to={`/contact?category=${service.category}#devis`}
                          data-conversion="service_quote_click"
                          aria-label={`Demander un devis pour ${service.title}`}
                          className="inline-flex min-h-11 items-center justify-center rounded-md px-1 py-2 text-base font-semibold text-dark underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:bg-primary-soft"
                        >
                          Demander un devis
                        </Link>
                      </div>
                    </article>
                  );
                })}
            </div>
          </section>
        ))}
      </div>
      <section className="mt-8 max-w-3xl" aria-labelledby="pricing-title">
        <h2 tabIndex={-1} id="pricing-title" className="mb-3 text-xl font-semibold text-dark">
          Des tarifs annoncés à l’avance
        </h2>
        <PricingTerms />
        <p className="mt-2 text-base leading-relaxed text-subtle">
          Les prix affichés sont des tarifs de départ. Le montant total est confirmé sur devis avant
          l’intervention.
        </p>
      </section>
      <section className="mt-8 max-w-3xl" aria-labelledby="service-area-title">
        <h2 id="service-area-title" className="mb-3 text-xl font-semibold text-dark">
          À domicile ou à distance
        </h2>
        <ServiceArea />
      </section>
      <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-dark p-7 text-white sm:p-8 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-semibold">Vous ne savez pas quoi choisir ?</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/75">
            Décrivez-moi votre besoin. Je vous aide à choisir le service adapté.
          </p>
        </div>
        <Link
          to="/contact?category=Autre#devis"
          data-conversion="quote_click"
          className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-brand px-6 py-3 font-semibold text-dark transition-colors hover:bg-primary-hover"
        >
          Parler de mon besoin
        </Link>
      </div>
    </div>
  </section>
);
