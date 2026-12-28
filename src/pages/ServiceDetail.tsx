import { businessId, localArea, remoteArea } from '../content/business';
import { ChevronRightIcon } from '@heroicons/react/20/solid';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ServiceArea } from '../components/ServiceArea';
import { servicePages, type ServicePageContent } from '../content/servicePages';

export const ServiceDetail = ({ page }: { page: ServicePageContent }) => (
  <>
    <script type="application/ld+json">
      {JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            serviceType: page.navLabel,
            name: page.title,
            url: 'https://moncoinpc.fr' + page.path,
            description: page.intro,
            provider: { '@id': businessId },
            areaServed: localArea,
            ...(page.remote && {
              availableChannel: {
                '@type': 'ServiceChannel',
                serviceUrl: `https://moncoinpc.fr/contact?category=${page.category === 'Formation' ? 'Formation' : 'Assistance'}#devis`,
                servicePhone: {
                  '@type': 'ContactPoint',
                  telephone: '+33666397517',
                  contactType:
                    page.category === 'Formation'
                      ? 'Cours à distance'
                      : 'Assistance logicielle à distance',
                  areaServed: remoteArea,
                },
              },
            }),
          },
          {
            '@type': 'BreadcrumbList',
            itemListElement: ['Accueil', 'Services', page.navLabel].map((name, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name,
              item: 'https://moncoinpc.fr' + ['/', '/services', page.path][index],
            })),
          },
        ],
      })}
    </script>
    <PageMeta
      title={page.metaTitle}
      description={page.metaDescription}
      canonical={`https://moncoinpc.fr${page.path}`}
    />
    <section className="page-surface px-4 pb-12 pt-2 sm:px-6 sm:pt-5 md:pb-16">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Fil d’Ariane"
          className="mb-3 flex flex-wrap items-center gap-x-2 text-sm text-subtle sm:mb-6"
        >
          <Link
            to="/"
            className="inline-flex min-h-11 items-center rounded-md underline underline-offset-4"
          >
            Accueil
          </Link>
          <span className="inline-flex items-center gap-2">
            <ChevronRightIcon className="size-4 shrink-0" aria-hidden="true" />
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center rounded-md underline underline-offset-4"
            >
              Services
            </Link>
          </span>
          <span aria-current="page" className="inline-flex items-center gap-2">
            <ChevronRightIcon className="size-4 shrink-0" aria-hidden="true" />
            {page.navLabel}
          </span>
        </nav>
        <header className="mb-8 max-w-3xl">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-dark sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-3 font-semibold leading-relaxed text-dark">
            {page.summary}
            {page.path === '/montage-pc' && (
              <Link
                to="#montage-accompagne"
                className="block w-fit min-h-11 rounded-md py-2 underline decoration-primary decoration-2 underline-offset-4"
              >
                Montage accompagné chez vous sur devis
              </Link>
            )}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-3">
            <Link
              to={`/contact?category=${page.category}#devis`}
              data-conversion="service_quote_click"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-5 py-3 text-center font-semibold text-dark transition-colors hover:bg-primary-hover"
            >
              {page.action}
            </Link>
            <a
              href="tel:+33666397517"
              data-conversion="phone_click"
              className="inline-flex min-h-12 items-center font-semibold text-dark underline underline-offset-4"
            >
              Appeler le 06 66 39 75 17
            </a>
          </div>
          <p className="mt-5 text-lg leading-8 text-subtle">{page.intro}</p>
        </header>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] lg:gap-12">
          <div className="min-w-0 space-y-9">
            {page.sections.map((section) => (
              <section key={section.title} id={section.id} tabIndex={section.id ? -1 : undefined}>
                <h2 className="text-2xl font-semibold leading-snug text-dark">{section.title}</h2>
                <p className="mt-3 leading-7 text-subtle">{section.text}</p>
                {section.bullets && (
                  <ul className="mt-4 list-disc space-y-3 pl-5 leading-7 text-subtle">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.link && (
                  <Link
                    to={section.link.to}
                    data-conversion={
                      section.link.to.startsWith('/contact?') ? 'service_quote_click' : undefined
                    }
                    className="mt-2 inline-flex min-h-11 items-center py-2 font-medium text-dark underline decoration-primary underline-offset-4"
                  >
                    {section.link.label}
                  </Link>
                )}
              </section>
            ))}
            {page.path === '/montage-pc' && (
              <section
                id="montage-accompagne"
                tabIndex={-1}
                className="rounded-2xl bg-primary-soft p-6 sm:p-7"
              >
                <h2 className="text-2xl font-semibold text-dark">
                  Vous préférez apprendre en montant votre PC ?
                </h2>
                <p className="mt-3 leading-7 text-subtle">
                  Chez vous, je vous guide pour installer les composants, brancher les câbles et
                  vérifier le premier démarrage. Nous convenons du prix de la séance sur devis. Les
                  pièces et les licences éventuelles sont en supplément.
                </p>
                <Link
                  to="/contact?category=MontageAccompagne#devis"
                  data-conversion="service_quote_click"
                  className="mt-3 inline-flex min-h-11 items-center rounded-md py-2 font-semibold text-dark underline decoration-primary decoration-2 underline-offset-4"
                >
                  Préparer mon montage accompagné
                </Link>
              </section>
            )}
            <section aria-labelledby="service-steps-title">
              <h2 id="service-steps-title" className="text-2xl font-semibold text-dark">
                Comment se déroule la prestation ?
              </h2>
              <ol className="mt-4 list-decimal space-y-5 pl-5 marker:font-semibold marker:text-dark">
                {page.steps.map((step) => (
                  <li key={step.title} className="pl-1">
                    <h3 className="font-semibold text-dark">{step.title}</h3>
                    <p className="mt-1 leading-7 text-subtle">{step.text}</p>
                  </li>
                ))}
              </ol>
            </section>
            <section aria-labelledby="service-questions-title">
              <h2 id="service-questions-title" className="mb-3 text-2xl font-semibold text-dark">
                Vos questions
              </h2>
              <div className="divide-y divide-dark/10 border-y border-dark/10">
                {page.questions.map((item) => (
                  <details key={item.question} className="py-2">
                    <summary className="min-h-11 cursor-pointer rounded-md py-3 font-semibold leading-relaxed text-dark">
                      {item.question}
                    </summary>
                    <p className="pb-4 leading-7 text-subtle">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          </div>
          <aside
            aria-label="Tarifs et secteur d’intervention"
            className="min-w-0 rounded-2xl bg-surface p-6 shadow-[0_8px_24px_rgba(23,36,44,0.08)] sm:p-7"
          >
            <h2 className="text-xl font-semibold text-dark">Tarif et conditions</h2>
            <p className="mt-4 text-2xl font-bold text-dark">{page.price}</p>
            <p className="mt-3 leading-7 text-subtle">{page.priceNote}</p>
            <h2 className="mb-3 mt-6 border-t border-dark/10 pt-6 text-xl font-semibold text-dark">
              Mon secteur d’intervention
            </h2>
            <ServiceArea remote={page.remote} />
          </aside>
        </div>
        <nav aria-label="Autres prestations" className="mt-12 border-t border-dark/10 pt-6">
          <p className="font-semibold text-dark">D’autres besoins ?</p>
          <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
            {servicePages
              .filter((related) => page.related.includes(related.category))
              .map((related) => (
                <Link
                  key={related.path}
                  to={related.path}
                  className="inline-flex min-h-11 items-center rounded-md py-2 font-medium text-dark underline decoration-primary underline-offset-4"
                >
                  {related.navLabel}
                </Link>
              ))}
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center rounded-md py-2 font-medium text-dark underline underline-offset-4"
            >
              Tous les services et tarifs
            </Link>
          </div>
        </nav>
      </div>
    </section>
  </>
);
