export const businessId = 'https://moncoinpc.fr/#entreprise';
export const facebookUrl = 'https://www.facebook.com/profile.php?id=61597239316828';
export const googleBusinessUrl = 'https://share.google/ekxJGDWxQfVtYpFdM';
export const localArea = [
  'La Ville-aux-Bois-lès-Pontavert',
  'Corbeny',
  'Villeneuve-sur-Aisne',
  'Cormicy',
  'Berry-au-Bac',
  'Pontavert',
  'Beaurieux',
  'Craonne',
  'Concevreux',
  'Aguilcourt',
  'Œuilly (02160)',
].map((name) => ({
  '@type': 'Place',
  name,
  ...(name === 'Villeneuve-sur-Aisne'
    ? { containsPlace: { '@type': 'Place', name: 'Guignicourt' } }
    : {}),
}));
export const remoteArea = { '@type': 'Country', name: 'France' };
