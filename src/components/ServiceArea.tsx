export const ServiceArea = ({ remote = true }: { remote?: boolean }) => (
  <div className="space-y-3 leading-relaxed text-subtle">
    <p>
      À domicile autour de La Ville-aux-Bois-lès-Pontavert : le secteur habituel correspond à
      environ 40 minutes de trajet aller. Les déplacements plus éloignés sont étudiés sur demande,
      selon la prestation.
    </p>
    <p>Au-delà de 15 km, les éventuels frais de déplacement sont annoncés avant votre accord.</p>
    {remote && (
      <p>
        Cours et assistance à distance partout en France, selon le sujet et pour les problèmes
        logiciels compatibles.
      </p>
    )}
  </div>
);
