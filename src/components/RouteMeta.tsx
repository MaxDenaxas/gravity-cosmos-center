import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageMeta, notFoundMeta } from '../data/seo';

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/** Ορίζει τίτλο και περιγραφή ανάλογα με τη σελίδα που είναι ανοιχτή. */
const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const key = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const known = pageMeta[key];
    const { title, description } = known ?? notFoundMeta;

    document.title = title;
    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    // Οι άγνωστες διευθύνσεις (404) δεν πρέπει να μπαίνουν στο Google.
    const robots = document.head.querySelector('meta[name="robots"]');
    if (known) {
      robots?.remove();
    } else {
      setMeta('meta[name="robots"]', 'name', 'robots', 'noindex');
    }
  }, [pathname]);

  return null;
};

export default RouteMeta;
