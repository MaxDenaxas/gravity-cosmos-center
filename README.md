# Gravity — ιστοσελίδα

Στατική ιστοσελίδα (single-page εφαρμογή) για το Κέντρο Ειδικών Θεραπειών Gravity στο Περιστέρι.
Δεν έχει backend, βάση δεδομένων ή φόρμες: η επικοινωνία γίνεται με σύνδεσμους `tel:` και `mailto:`.

## Σελίδες

| Διαδρομή | Περιεχόμενο |
|---|---|
| `/` | Αρχική: Hero, υπηρεσίες, χώρος, ψυχολόγος |
| `/about` | Η φιλοσοφία μας |
| `/services` | Υπηρεσίες και σε ποιους απευθυνόμαστε |
| `/our-space` | Φωτογραφίες του χώρου |
| `/location` | Διεύθυνση, ώρες, χάρτης Google |
| `/contact` | Στοιχεία επικοινωνίας |
| άλλες | Σελίδα 404 |

## Τεχνολογίες

Vite 6 · React 18 · TypeScript (strict) · React Router 7 · Tailwind CSS 3 ·
Radix UI Dialog (παράθυρα και πλευρικό μενού, με components στυλ shadcn/ui στο `src/components/ui`).

## Εντολές

Χρειάζεται Node.js και npm.

```sh
npm ci            # εγκατάσταση πακέτων
npm run dev       # τοπικός server στο http://localhost:8080
npm run build     # παραγωγή στο dist/
npm run preview   # προεπισκόπηση του build
npm run lint      # ESLint
npm run typecheck # έλεγχος τύπων TypeScript
```

## Πού αλλάζει τι

- **Στοιχεία επικοινωνίας** (τηλέφωνο, email, διεύθυνση, ώρες, social, σύνδεσμος χάρτη): `src/data/contact.ts`.
  Το JSON-LD μέσα στο `index.html` είναι στατικό και δεν διαβάζει αυτό το αρχείο· αν αλλάξουν τα στοιχεία, αλλάζει και εκεί.
- **Τίτλος και περιγραφή κάθε σελίδας** (Google, καρτέλα browser, κοινοποίηση): `src/data/seo.ts`.
  Ορίζονται με JavaScript στον browser, όχι στο αρχικό HTML.
- **Κοινή διάταξη** (επάνω μπάρα, μενού, footer, κουμπί κλήσης στο κινητό): `src/components/Layout.tsx`.
- **Εικόνες**: `src/assets`. Το `gravity-logo.png` και το `gravity-logo.jpg` δεν φορτώνονται στο σάιτ·
  κρατούνται ως πηγή για το favicon και την εικόνα κοινοποίησης (`public/`).

## Εικόνα κοινοποίησης

Οι ετικέτες `og:image` και `twitter:image` θέλουν απόλυτη διεύθυνση. Προστίθενται στο build μόνο αν οριστεί
η μεταβλητή `VITE_SITE_URL` (π.χ. `https://ΟΝΟΜΑ.pages.dev`, χωρίς τελική κάθετο). Δες `.env.example`.
Σε υπηρεσία φιλοξενίας ορίζεται ως μεταβλητή περιβάλλοντος του build. Χωρίς αυτήν οι ετικέτες εικόνας παραλείπονται.

## Δημοσίευση

Το `npm run build` βγάζει στατικά αρχεία στο `dist/`. Επειδή οι σελίδες αλλάζουν με JavaScript,
ο server πρέπει να σερβίρει το `index.html` για διευθύνσεις όπως `/about` ή `/contact`.

Γνωστά ανοιχτά θέματα:

- Το `canonical` και το JSON-LD στο `index.html` δείχνουν στο `https://gravity-center.gr`, που προς το παρόν δεν επιλύεται.
- Δεν υπάρχει `sitemap.xml`.
- Το αρχικό HTML είναι κενό· το περιεχόμενο δημιουργείται με JavaScript.

## Ιστορικό

Το project ξεκίνησε με το Lovable. Το πακέτο `lovable-tagger` παραμένει ως εργαλείο ανάπτυξης (ενεργό μόνο σε development mode: `npm run dev` και `npm run build:dev`).
