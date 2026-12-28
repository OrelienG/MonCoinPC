import { googleBusinessUrl } from '../content/business';
import {
  CheckBadgeIcon,
  ArrowRightIcon,
  ArrowDownIcon,
  ArrowUpRightIcon,
  MapPinIcon,
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
import { StarRating } from './StarRating';
import { formatRating, reviewSummary } from '../lib/reviews';
import type { ReviewsResponse } from '../hooks/useGoogleReviews';
import hero480 from '../assets/optimized/hero-workshop-480.webp';
import hero960 from '../assets/optimized/hero-workshop-960.webp';
import hero1440 from '../assets/optimized/hero-workshop-1440.webp';

function Circuit() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 170 130"
      className="traces"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
    >
      <path d="M7 111 H49 L138 22 H164 M8 94 H43 L128 9 H150 M30 128 H55 L148 35 H169" />
      {[
        [7, 111],
        [8, 94],
        [30, 128],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="5" />
      ))}
    </svg>
  );
}
export const Hero = ({ reviewsData }: { reviewsData: ReviewsResponse | null }) => {
  const { rating, reviewCount } = reviewSummary(reviewsData);
  return (
    <section className="intro wrap">
      <div className="pitch">
        <Link to="/#secteur" className="place">
          <MapPinIcon />
          Corbeny, Guignicourt et alentours
        </Link>
        <h1>
          Votre informatique. <span>Votre besoin, compris.</span>
        </h1>
        <p>
          <strong className="font-semibold text-dark">Réparation de PC dès 30&nbsp;€</strong>, hors
          pièces et licences. Montage et vente sur commande. Cours et assistance chez vous ou à
          distance.
        </p>
        <div className="actions">
          <Link className="cta" data-conversion="quote_click" to="/contact#devis">
            Demander un devis <ArrowRightIcon />
          </Link>
          <Link to="/services">Voir les tarifs</Link>
        </div>
        {rating !== undefined && reviewCount !== undefined ? (
          <Link className="rating" to="/#avis">
            <StarRating rating={rating} hideLabel />
            <strong>{formatRating(rating)}/5</strong> <u>{reviewCount} avis Google</u>
            <ArrowDownIcon />
          </Link>
        ) : (
          <a
            className="rating"
            href={googleBusinessUrl}
            target="_blank"
            rel="noreferrer"
            data-conversion="google_reviews_click"
          >
            <u>Lire les avis sur Google</u>
            <ArrowUpRightIcon />
          </a>
        )}
      </div>
      <figure>
        <Circuit />
        <img
          src={hero960}
          srcSet={`${hero480} 480w, ${hero960} 960w, ${hero1440} 1440w`}
          sizes="(max-width: 900px) min(90vw, 490px), min(41vw, 576px)"
          alt="Intervention sur les composants d’un PC fixe ouvert"
          width="1536"
          height="1024"
          fetchPriority="high"
          decoding="async"
        />

        <figcaption>
          <CheckBadgeIcon />
          <div>
            <strong>Plus de 10 ans</strong> de pratique
          </div>
        </figcaption>
      </figure>
    </section>
  );
};
