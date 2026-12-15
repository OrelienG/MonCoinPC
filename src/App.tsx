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
    name: 'Mon Coin PC',
    url: 'https://www.moncoinpc.fr',
    telephone: '+33666397517',
    email: 'contact@moncoinpc.fr',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '44 Route de Craonne',
      addressLocality: 'La Ville-aux-Bois-lès-Pontavert',
      postalCode: '02160',
      addressCountry: 'FR',
    },
    areaServed:
      'À domicile autour de La Ville-aux-Bois-lès-Pontavert, environ 40 minutes de trajet aller ; plus loin sur demande. Cours et assistance logicielle à distance en France.',
    openingHours: ['Mo-Sa 10:00-20:00', 'Su 10:00-18:00'],
    priceRange: '€€',
    sameAs: ['https://share.google/ekxJGDWxQfVtYpFdM'],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+33666397517',
      contactType: 'customer service',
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
                  title="Dépannage et cours informatiques dans l’Aisne | Mon Coin PC"
                  description="Dépannage, montage de PC et cours informatiques dans l’Aisne. Montage accompagné chez vous, cours à domicile ou à distance avec Mon Coin PC."
                  canonical="https://www.moncoinpc.fr/"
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
                  description="Réparation, entretien, cours informatiques et montage de PC accompagné dans l’Aisne. Cours à domicile ou à distance. Tarifs confirmés avant la prestation."
                  canonical="https://www.moncoinpc.fr/services"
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
                  title="Devis dépannage informatique | Mon Coin PC"
                  description="Demandez un devis pour une réparation, un montage de PC ou des cours informatiques avec Mon Coin PC. À domicile ou à distance selon la prestation."
                  canonical="https://www.moncoinpc.fr/contact"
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
                  canonical="https://www.moncoinpc.fr/legal-notice"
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
      <Footer />
      <MobileContactBar />
    </div>
  );
};
