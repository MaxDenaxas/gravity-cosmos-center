import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { pageMeta, notFoundMeta } from '../data/seo';
import { pageUrl } from '../data/site';

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href: string | null) => {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (href === null) {
    link?.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

/** Ορίζει τίτλο, περιγραφή και canonical ανάλογα με τη σελίδα που είναι ανοιχτή. */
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

    // Οι άγνωστες διευθύνσεις (404) δεν πρέπει να μπαίνουν στο Google και δεν έχουν canonical.
    const robots = document.head.querySelector('meta[name="robots"]');
    if (known) {
      const url = pageUrl(key);
      setCanonical(url);
      setMeta('meta[property="og:url"]', 'property', 'og:url', url);
      robots?.remove();
    } else {
      setCanonical(null);
      document.head.querySelector('meta[property="og:url"]')?.remove();
      setMeta('meta[name="robots"]', 'name', 'robots', 'noindex');
    }
  }, [pathname]);

  return null;
};

export default RouteMeta;
