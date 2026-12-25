import { facebookUrl, googleBusinessUrl } from '../content/business';
import { Link } from 'react-router-dom';
import { servicePages } from '../content/servicePages';

export const Footer = () => {
  return (
    <footer className="border-t border-white/5 bg-dark py-5 text-sm text-white/60 md:py-6">
      <div className="mx-auto grid max-w-7xl gap-5 px-4 text-center lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-7 lg:text-left">
        <div>
          <p className="text-base font-semibold tracking-tight">
            <span className="text-brand">Mon </span>
            <span className="text-white">Coin </span>
            <span className="text-brand">PC</span>
          </p>
          <p className="mt-1 text-xs text-white/60">
            Entreprise créée en avril 2025 · plus de 10 ans de pratique
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 lg:justify-start">
            <a
              href={googleBusinessUrl}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Fiche Google
            </a>
            <a
              href={facebookUrl}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Facebook
            </a>
          </div>
        </div>

        <nav aria-label="Pied de page" className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          <Link to="/" className="inline-flex min-h-11 items-center transition hover:text-brand">
            Accueil
          </Link>
          <Link
            to="/services"
            className="inline-flex min-h-11 items-center transition hover:text-brand"
          >
            Services
          </Link>
          <Link
            to="/contact"
            className="inline-flex min-h-11 items-center transition hover:text-brand"
          >
            Contact
          </Link>
          <Link
            to="/legal-notice"
            className="inline-flex min-h-11 items-center transition hover:text-brand"
          >
            Mentions légales
          </Link>
        </nav>

        <div className="text-xs lg:text-right">
          <a
            href="tel:+33666397517"
            data-conversion="phone_click"
            className="inline-flex min-h-11 items-center text-white/80 transition hover:text-brand"
          >
            06 66 39 75 17
          </a>
          <p className="mt-1">La Ville-aux-Bois-lès-Pontavert</p>
          <p className="mt-1 text-white/60">© {new Date().getFullYear()} Mon Coin PC</p>
        </div>
      </div>
      <nav
        aria-label="Prestations en détail"
        className="mx-auto mt-4 flex max-w-5xl flex-wrap justify-center gap-x-6 gap-y-1 border-t border-white/10 px-4 pt-3"
      >
        {servicePages.map((page) => (
          <Link
            key={page.path}
            to={page.path}
            className="inline-flex min-h-11 items-center underline underline-offset-4 transition hover:text-brand"
          >
            {page.navLabel}
          </Link>
        ))}
      </nav>
    </footer>
  );
};
