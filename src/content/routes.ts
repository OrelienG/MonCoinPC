import { servicePages } from './servicePages';
export const publicRoutes = [
  '/services',
  '/contact',
  '/legal-notice',
  ...servicePages.map((page) => page.path),
];
