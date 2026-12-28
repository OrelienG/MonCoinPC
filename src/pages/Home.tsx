import {
  ArrowRightIcon,
  WrenchScrewdriverIcon,
  CpuChipIcon,
  AcademicCapIcon,
} from '@heroicons/react/24/outline';
import { businessId } from '../content/business';
import { Hero } from '../components/Hero';
import { TrustSection } from '../components/TrustSection';
import { Link } from 'react-router-dom';
import { GoogleReviews } from '../components/GoogleReviews';
import { useGoogleReviews } from '../hooks/useGoogleReviews';
import { ServiceArea } from '../components/ServiceArea';

const choices = [
  [
    WrenchScrewdriverIcon,
    'Réparer mon PC',
    'Il ralentit, chauffe ou ne démarre plus ? Je cherche la cause et vous explique la solution.',
    'À partir de 30\u00a0€',
    '/depannage-informatique',
  ],
  [
    CpuChipIcon,
    'Monter mon PC',
    'Je choisis les composants avec vous. Je monte votre PC ou je vous accompagne pas à pas.',
    'Assemblage dès 90\u00a0€',
    '/montage-pc',
  ],
  [
    AcademicCapIcon,
    'Apprendre à mon rythme',
    'Gérer vos photos, envoyer un e-mail, utiliser une imprimante… On pratique ensemble sur votre matériel.',
    'Cours sur devis',
    '/cours-informatique',
  ],
] as const;
const steps = [
  [
    'Vous décrivez le problème',
    'Un écran noir, un PC qui rame ? Dites-moi ce que vous voyez, par téléphone ou par message.',
  ],
  [
    'Je pose un diagnostic',
    'Je vous explique la cause, la réparation proposée et son prix. Vous décidez si on continue.',
  ],
  [
    'On vérifie ensemble',
    'Je teste votre PC avec vous et je vous montre ce qui a changé. Vous pouvez me poser vos questions.',
  ],
];
function Process() {
  return (
    <section className="process" aria-labelledby="process-title">
      <div className="wrap">
        <h2 id="process-title">Comment se passe un dépannage&nbsp;?</h2>
        <ol>
          {steps.map(([title, copy], i) => (
            <li key={title}>
              <span aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
        <Link
          to="/#diagnostic"
          onClick={() => {
            const panel = document.querySelector<HTMLDetailsElement>('#diagnostic');
            if (panel) panel.open = true;
          }}
        >
          Quel est le prix du diagnostic&nbsp;?
        </Link>
      </div>
    </section>
  );
}
export const Home = () => {
  const reviewsData = useGoogleReviews();
  return (
    <div className="home">
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          url: 'https://moncoinpc.fr/',
          name: 'Mon Coin PC',
          inLanguage: 'fr-FR',
          publisher: { '@id': businessId },
        })}
      </script>
      <Hero reviewsData={reviewsData} />
      <section className="paths" id="choix" tabIndex={-1}>
        <div className="wrap">
          <h2 className="text-center">De quoi avez-vous besoin&nbsp;?</h2>
          <div className="choices">
            {choices.map(([Icon, name, detail, price, href]) => (
              <Link key={href} to={href}>
                <Icon />
                <h3>{name}</h3>
                <p>{detail}</p>
                <div>
                  {price}
                  <ArrowRightIcon />
                </div>
              </Link>
            ))}
          </div>

          <div className="more">
            <Link to="/vente-ordinateurs">
              Choisir un PC neuf ou reconditionné <ArrowRightIcon />
            </Link>
            <Link to="/services">
              Tous les services et tarifs <ArrowRightIcon />
            </Link>
          </div>
        </div>
      </section>
      <Process />
      <div id="avis" tabIndex={-1}>
        <GoogleReviews reviewsData={reviewsData} />
      </div>
      <TrustSection />
      <section tabIndex={-1} id="secteur" className="paths">
        <div className="wrap split">
          <div>
            <h2>J’interviens chez vous ou à distance</h2>
            <Link className="cta" to="/contact">
              Me contacter <ArrowRightIcon />
            </Link>
            <div>
              <nav aria-label="Interventions à domicile" className="mt-3 flex flex-col items-start">
                {[
                  ['/depannage-informatique', 'Dépannage informatique à domicile'],
                  ['/cours-informatique', 'Cours individuels sur votre ordinateur'],
                  ['/montage-pc#montage-accompagne', 'Monter votre PC ensemble'],
                  ['/installation-cameras', 'Installer des caméras de surveillance'],
                ].map(([to, label]) => (
                  <Link
                    key={to}
                    className="inline-flex min-h-11 items-center underline decoration-brand underline-offset-4"
                    to={to}
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
          <div>
            <ServiceArea expanded />
            <p className="mt-3">
              Pour déposer ou récupérer votre matériel à La Ville-aux-Bois-lès-Pontavert,
              contactez-moi avant de venir. L’accueil se fait uniquement sur rendez-vous.
            </p>
            <p className="mt-3">
              Vous habitez plus loin ou votre commune n’est pas citée&nbsp;?{' '}
              <a className="underline" data-conversion="phone_click" href="tel:+33666397517">
                Appelez-moi au 06 66 39 75 17
              </a>{' '}
              pour vérifier si je peux me déplacer.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
