import { servicePages } from './servicePages.ts';
export const publicRoutes = [
  '/services',
  '/contact',
  '/legal-notice',
  ...servicePages.map((page) => page.path),
];
