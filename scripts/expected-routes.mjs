// Independent of the renderer so a deleted public page fails both checks.
export const detailCategories = {
  'depannage-informatique': 'Reparation',
  'cours-informatique': 'Formation',
  'montage-pc': 'Assemblage',
  'vente-ordinateurs': 'Ordinateurs',
  'installation-cameras': 'Cameras',
  'recuperation-donnees': 'Donnees',
  'entretien-optimisation': 'Maintenance',
};
export const detailRoutes = Object.keys(detailCategories);
export const routes = ['', 'services', 'contact', 'legal-notice', ...detailRoutes];
