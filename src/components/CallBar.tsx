import { Phone } from 'lucide-react';
import { contact } from '../data/contact';

/**
 * Κολλητό κουμπί κλήσης στο κάτω μέρος της οθόνης, μόνο σε κινητό.
 * Ένα πάτημα (σύνδεσμος tel:), ύψος 48px, ορατό σε όλες τις σελίδες.
 */
const CallBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-[#4B2E83]/95 backdrop-blur-md border-t border-white/10 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
    <a
      href={contact.phone.href}
      className="cta-glow flex min-h-12 w-full items-center justify-center gap-3 rounded-xl bg-cta px-4 font-bold text-cta-foreground shadow-lg shadow-cta/30"
    >
      <Phone size={20} aria-hidden="true" />
      <span>Καλέστε μας</span>
      <span>{contact.phone.display}</span>
    </a>
  </div>
);

export default CallBar;
