import { services, serviceGroups } from '../content/services';
import type { ServiceCategory } from '../content/categories';
import { servicePages } from '../content/servicePages';
import { businessId } from '../content/business';
import { PricingTerms } from '../components/PricingTerms';
import { ServiceArea } from '../components/ServiceArea';
import {
  WrenchScrewdriverIcon,
  ChevronDownIcon,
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

const detailPaths: Record<string, string> = {
  ...Object.fromEntries(servicePages.map(({ category, path }) => [category, path])),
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
} satisfies Record<ServiceCategory, typeof UserGroupIcon>;

export const Services = () => (
  <section className="page-surface px-4 py-5 sm:py-8 md:py-10">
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
      <div className="mx-auto mb-4 max-w-3xl text-center sm:mb-6">
        <h1 className="text-4xl font-bold text-dark sm:text-5xl">Services et tarifs</h1>
        <p className="mx-auto mt-3 max-w-2xl text-balance text-base leading-relaxed text-subtle sm:text-lg">
          Réparation dès 30&nbsp;€ et montage dès 90&nbsp;€, hors pièces et licences.
        </p>
        <p className="mt-2 text-balance text-base leading-relaxed text-subtle">
          Diagnostic offert si vous me confiez la réparation.{' '}
          <Link
            className="inline-block py-1 font-medium text-dark underline underline-offset-4 hover:decoration-primary"
            to="#pricing-title"
          >
            Voir les conditions
          </Link>
        </p>
      </div>
      <nav
        aria-label="Accès rapide aux services"
        className="mb-6 grid grid-cols-2 gap-x-2 gap-y-1 border-y border-dark/10 py-1 md:flex md:justify-center md:gap-x-4 lg:mb-8 lg:gap-x-7"
      >
        {serviceGroups.map((group) => {
          const lastWord = group.shortcut.lastIndexOf(' ') + 1;
          return (
            <Link
              key={group.id}
              to={`#services-${group.id}`}
              className="flex min-h-11 items-center justify-center rounded-md py-2 text-center text-balance font-semibold text-dark transition-colors hover:bg-primary-soft"
            >
              <span>
                {group.shortcut.slice(0, lastWord)}
                <span className="inline-block max-w-full">
                  {group.shortcut.slice(lastWord)}
                  <ChevronDownIcon
                    className="ml-1 inline-block size-4 align-middle text-primary"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
              </span>
            </Link>
          );
        })}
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
                  const Icon = serviceIcons[service.category];
                  return (
                    <article
                      key={service.category}
                      id={service.category}
                      tabIndex={-1}
                      className="flex flex-col rounded-2xl bg-surface p-5 sm:p-6 shadow-[0_8px_24px_rgba(23,36,44,0.08)]"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0 [overflow-wrap:anywhere]">
                          <h3 className="text-xl font-semibold leading-snug text-dark">
                            {service.title}
                          </h3>
                          <p className="mt-1 font-medium text-dark">{service.price}</p>
                        </div>
                      </div>
                      <p className="mt-4 flex-1 text-base leading-relaxed text-subtle">
                        {service.description}
                      </p>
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
                        {detailPaths[service.category] && (
                          <Link
                            to={detailPaths[service.category]}
                            aria-label={`En savoir plus : ${service.title}`}
                            className="inline-flex min-h-11 items-center rounded-md font-medium text-dark underline underline-offset-4 hover:decoration-primary"
                          >
                            En savoir plus
                          </Link>
                        )}
                        <Link
                          to={`/contact?category=${service.category}#devis`}
                          data-conversion="service_quote_click"
                          aria-label={`Demander un devis pour ${service.title}`}
                          className="ml-auto inline-flex min-h-11 items-center justify-center rounded-md py-2 text-base font-semibold text-dark underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:bg-primary-soft"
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
