import { Link } from 'react-router-dom';

export const ServiceArea = ({
  remote = true,
  expanded = false,
}: {
  remote?: boolean;
  expanded?: boolean;
}) => (
  <div className="space-y-3 leading-relaxed text-subtle">
    <p>
      Je me déplace chez les particuliers et les professionnels sur rendez-vous, dans un secteur
      d’environ 40 minutes de route autour de La Ville-aux-Bois-lès-Pontavert.
    </p>
    {expanded ? (
      <>
        <p>
          J’interviens par exemple à Corbeny, Pontavert, Berry-au-Bac, Cormicy et Guignicourt
          (Villeneuve-sur-Aisne), ainsi qu’à Beaurieux, Craonne, Concevreux, Aguilcourt et Œuilly
          (02160).
        </p>
        <p>
          Vous êtes du côté de Reims, Laon, Soissons, Fismes, Rethel, Saint-Erme-Outre-et-Ramecourt
          ou Sissonne ? Le déplacement dépend du trajet et du type d’intervention.
        </p>
      </>
    ) : (
      <Link
        to="/#secteur"
        className="inline-flex min-h-11 items-center font-medium text-dark underline underline-offset-4"
      >
        Voir des exemples de communes
      </Link>
    )}
    {!expanded && (
      <p>
        Plus loin ?{' '}
        <a
          href="tel:+33666397517"
          data-conversion="phone_click"
          className="font-medium text-dark underline underline-offset-4"
        >
          Appelez-moi
        </a>{' '}
        pour voir si le déplacement est possible.
      </p>
    )}
    <p>Au-delà de 15 km, les éventuels frais de déplacement sont annoncés avant votre accord.</p>
    {remote && (
      <p>
        Cours et{' '}
        <Link
          className="font-medium text-dark underline underline-offset-4"
          to="/depannage-informatique#assistance-distance"
        >
          assistance à distance
        </Link>{' '}
        partout en France pour les besoins compatibles.
      </p>
    )}
  </div>
);
