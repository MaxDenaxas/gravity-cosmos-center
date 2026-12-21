import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/**
 * Κάθε νέα σελίδα (σύνδεσμος ή redirect) ανοίγει από την κορυφή.
 * Στο «πίσω»/«μπροστά» του browser (POP) δεν κάνουμε τίποτα, ώστε ο browser
 * να επαναφέρει τη θέση κύλισης που είχε ο χρήστης.
 */
const ScrollToTop = () => {
  const { pathname, search } = useLocation();
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    if (navigationType !== 'POP') {
      window.scrollTo(0, 0);
    }
  }, [pathname, search, navigationType]);

  return null;
};

export default ScrollToTop;
