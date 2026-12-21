/**
 * Τα στοιχεία επικοινωνίας του κέντρου, σε ένα μόνο σημείο.
 * Όλα τα components διαβάζουν από εδώ. Αν αλλάξει κάτι, αλλάζει μόνο εδώ.
 * (Το JSON-LD στο index.html είναι στατικό και δεν μπορεί να εισάγει αυτό το αρχείο·
 * αν αλλάξουν τα στοιχεία, πρέπει να ενημερωθεί και εκείνο.)
 */
export const contact = {
  name: 'Gravity - Κέντρο Ειδικών Θεραπειών',
  phone: {
    href: 'tel:+306981219691',
    display: '698 121 9691',
  },
  email: 'gravity.center25@gmail.com',
  address: {
    street: 'Σαπφούς 2',
    city: 'Περιστέρι',
    postalCode: '121 37',
    region: 'Αττική',
    /** Όπως εμφανίζεται στις σελίδες. */
    full: 'Σαπφούς 2, Περιστέρι 121 37',
  },
  hours: [
    { days: 'Δευτέρα - Παρασκευή', time: '9:00 - 20:00' },
    { days: 'Σάββατο', time: '9:00 - 15:00' },
  ],
  social: {
    instagram: 'https://www.instagram.com/gravity_center25',
    facebook: 'https://www.facebook.com/groups/1291275665934673/',
  },
  mapsLink: 'https://maps.app.goo.gl/oteBKezSZz5gEuJk8',
} as const;
