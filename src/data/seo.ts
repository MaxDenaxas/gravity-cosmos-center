import { contact } from './contact';

export interface PageMeta {
  title: string;
  description: string;
}

/**
 * Τίτλος και περιγραφή ανά σελίδα (Google, καρτέλα browser, κοινοποίηση).
 * Όλα τα κείμενα προέρχονται από υπάρχοντα κείμενα του σάιτ.
 * Σημείωση: ορίζονται με JavaScript, άρα τα βλέπει όποιος εκτελεί JS (browser, Googlebot).
 */
const homeDescription =
  'Διεπιστημονικό κέντρο στο Περιστέρι (Σαπφούς 2). Παρέχουμε υπηρεσίες ψυχοθεραπείας, ειδικής αγωγής, λογοθεραπείας και εργοθεραπείας για παιδιά και ενήλικες.';

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: 'Gravity | Κέντρο Ψυχοθεραπείας & Ειδικής Αγωγής στο Περιστέρι',
    description: homeDescription,
  },
  '/about': {
    title: 'Η Φιλοσοφία μας | Gravity Περιστέρι',
    description:
      'Ποια η ιδέα πίσω από το Gravity. Το Gravity δημιουργήθηκε για να βοηθήσει τα παιδιά να βρουν το δικό τους κέντρο.',
  },
  '/services': {
    title: 'Οι Υπηρεσίες μας | Gravity Περιστέρι',
    description:
      'Λογοθεραπεία, εργοθεραπεία, ατομική ψυχοθεραπεία, συμβουλευτική, online συνεδρίες, ομαδική θεραπεία και ειδική αγωγή στο Περιστέρι.',
  },
  '/our-space': {
    title: 'Ο Χώρος μας | Gravity Περιστέρι',
    description:
      'Ένα ζεστό & ασφαλές περιβάλλον. Γνωρίστε το Κέντρο Ειδικών Θεραπειών Gravity.',
  },
  '/location': {
    title: 'Πού βρισκόμαστε | Gravity Περιστέρι',
    description: `${contact.address.full}. ${contact.hours
      .map((h) => `${h.days}: ${h.time}`)
      .join(', ')}.`,
  },
  '/contact': {
    title: 'Επικοινωνία | Gravity Περιστέρι',
    description: `Το πρώτο βήμα για να βρείτε την ισορροπία σας. Τηλ: ${contact.phone.display}, Email: ${contact.email}, ${contact.address.full}.`,
  },
};

export const notFoundMeta: PageMeta = {
  title: 'Η σελίδα δεν βρέθηκε | Gravity',
  description: homeDescription,
};
