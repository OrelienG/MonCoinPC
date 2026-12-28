import {
  businessId,
  facebookUrl,
  googleBusinessUrl,
  localArea,
  remoteArea,
} from './content/business';
import logo from './assets/optimized/logo-192.webp';
import { Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Services } from './pages/Services';
import { Contact } from './pages/Contact';
import { LegalNotice } from './pages/LegalNotice';
import { MobileContactBar } from './components/MobileContactBar';
import { PageMeta } from './components/PageMeta';
import { ScrollToTop } from './components/ScrollToTop';
import { ConversionTracker } from './components/ConversionTracker';
import { ServiceDetail } from './pages/ServiceDetail';
import { servicePages } from './content/servicePages';

export const App = () => {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': businessId,
    logo: new URL(logo, 'https://moncoinpc.fr/').href,
    foundingDate: '2025-04',
    name: 'Mon Coin PC',
    description:
      'Dépannage, montage, vente de PC sur commande et cours pour particuliers et professionnels. Sur rendez-vous, sans boutique physique.',
    url: 'https://moncoinpc.fr',
    telephone: '+33666397517',
    email: 'contact@moncoinpc.fr',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '44 Route de Craonne',
      addressLocality: 'La Ville-aux-Bois-lès-Pontavert',
      postalCode: '02160',
      addressCountry: 'FR',
    },
    areaServed: localArea,
    priceRange: '€€',
    sameAs: [googleBusinessUrl, facebookUrl],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+33666397517',
      contactType: 'Assistance logicielle et cours à distance',
      areaServed: remoteArea,
      availableLanguage: 'French',
    },
  };

  return (
    <div className="min-h-screen bg-light text-text font-sans flex flex-col">
      <script type="application/ld+json">{JSON.stringify(localBusinessSchema)}</script>
      <ScrollToTop />
      <ConversionTracker />
      <a href="#main-content" className="skip-link">
        Aller au contenu
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-grow">
        <Routes>
          {servicePages.map((page) => (
            <Route key={page.path} path={page.path} element={<ServiceDetail page={page} />} />
          ))}
          <Route
            path="/"
            element={
              <>
                <PageMeta
                  title="Dépannage informatique près de Corbeny et Guignicourt | Mon Coin PC"
                  description="Basé à La Ville-aux-Bois-lès-Pontavert, je répare et monte vos PC, et propose des ordinateurs sur commande. Cours et assistance à distance en France."
                  canonical="https://moncoinpc.fr/"
                />
                <Home />
              </>
            }
          />
          <Route
            path="/services"
            element={
              <>
                <PageMeta
                  title="Services et tarifs informatiques dans l’Aisne | Mon Coin PC"
                  description="Près de Corbeny et de Guignicourt, réparation PC dès 30 €, nettoyage dès 50 € et assemblage dès 90 €. Pièces et licences en supplément. Cours sur devis."
                  canonical="https://moncoinpc.fr/services"
                />
                <Services />
              </>
            }
          />
          <Route
            path="/contact"
            element={
              <>
                <PageMeta
                  title="Devis et contact informatique dans l’Aisne | Mon Coin PC"
                  description="Appelez le 06 66 39 75 17 ou décrivez votre besoin à Mon Coin PC. Devis pour particuliers et professionnels, sur rendez-vous ou à distance selon la prestation."
                  canonical="https://moncoinpc.fr/contact"
                />
                <Contact />
              </>
            }
          />
          <Route
            path="/legal-notice"
            element={
              <>
                <PageMeta
                  title="Mentions Légales - Mon Coin PC"
                  description="Consultez les mentions légales et les informations légales de Mon Coin PC."
                  canonical="https://moncoinpc.fr/legal-notice"
                />
                <LegalNotice />
              </>
            }
          />
          <Route
            path="*"
            element={
              <>
                <PageMeta
                  title="Page introuvable - Mon Coin PC"
                  description="La page que vous recherchez est introuvable. Explorez nos services ou contactez-nous."
                  noIndex
                />
                <NotFound />
              </>
            }
          />
        </Routes>
      </main>
      <div data-nosnippet="">
        <Footer />
        <MobileContactBar />
      </div>
    </div>
  );
};
