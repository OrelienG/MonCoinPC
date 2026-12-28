export const businessId = 'https://moncoinpc.fr/#entreprise';
export const facebookUrl = 'https://www.facebook.com/profile.php?id=61597239316828';
export const googleBusinessUrl = 'https://share.google/ekxJGDWxQfVtYpFdM';
export const serviceAreas = {
  Aisne: [
    'La Ville-aux-Bois-lès-Pontavert',
    'Pontavert',
    'Corbeny',
    'Berry-au-Bac',
    'Juvincourt-et-Damary',
    'Villeneuve-sur-Aisne',
    'Beaurieux',
    'Saint-Erme-Outre-et-Ramecourt',
    'Bourg-et-Comin',
    'Sissonne',
    'Athies-sous-Laon',
    'Laon',
  ],
  Marne: [
    'Cormicy',
    'Hermonville',
    'Loivre',
    'Tinqueux',
    'Fismes',
    'Saint-Brice-Courcelles',
    'Reims',
    'Bétheny',
  ],
};
export const localArea = Object.values(serviceAreas)
  .flat()
  .map((name) => ({
    '@type': 'Place',
    name,
    ...(name === 'Villeneuve-sur-Aisne'
      ? { containsPlace: { '@type': 'Place', name: 'Guignicourt' } }
      : {}),
  }));
export const remoteArea = { '@type': 'Country', name: 'France' };
