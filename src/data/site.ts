/**
 * Η διεύθυνση του σάιτ. Η τιμή ορίζεται στο vite.config.ts (προεπιλογή ή VITE_SITE_URL).
 */
export const siteUrl: string = __SITE_URL__;

/** Απόλυτη διεύθυνση σελίδας, π.χ. pageUrl('/about'). Η αρχική τελειώνει σε «/». */
export const pageUrl = (route: string): string => `${siteUrl}${route === '/' ? '/' : route}`;
