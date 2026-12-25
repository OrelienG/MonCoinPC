import { PhoneIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';
export const TrustSection = () => (
  <section className="personal">
    <div className="wrap split">
      <div>
        <h2>
          Du premier appel au dernier réglage, <span>c’est moi, Orélien.</span>
        </h2>
        <a className="cta" data-conversion="phone_click" href="tel:+33666397517">
          <PhoneIcon />
          06 66 39 75 17
        </a>
        <div>
          <Link
            className="inline-flex min-h-11 items-center mt-3 underline decoration-brand underline-offset-4"
            to="/services#services-learn"
          >
            Découvrir les cours et le montage accompagné
          </Link>
        </div>
      </div>
      <div>
        <p>
          Depuis La Ville-aux-Bois-lès-Pontavert, j’accompagne particuliers et professionnels. Je
          vous propose une solution et je vous annonce le tarif avant d’intervenir.
        </p>
        <details tabIndex={-1} id="diagnostic" open>
          <summary>Combien coûte le diagnostic ?</summary>Il est offert si vous me confiez la
          réparation. Sinon, comptez 30 € pour la première heure, puis 45 €/h uniquement avec votre
          accord.
        </details>
        <details>
          <summary>Faut-il prévoir des frais en plus ?</summary>Les pièces et les licences sont en
          supplément. Au-delà de 15 km, des frais de déplacement peuvent s’appliquer avec votre
          accord.
        </details>
      </div>
    </div>
  </section>
);
