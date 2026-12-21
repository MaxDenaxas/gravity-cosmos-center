import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import gravityLogo from '../assets/gravity-logo-transparent.png';
import ContactModal from './ContactModal';
import { contact } from '../data/contact';

const Footer = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <footer className="relative z-10 border-t border-white/10 bg-white/5 backdrop-blur-sm">
      <div className="container mx-auto px-4 pt-12 pb-28 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src={gravityLogo} alt="Κέντρο Ειδικών Θεραπειών Gravity Περιστέρι" width={80} height={80} className="w-20 h-20 object-contain rounded-full" />
            <p className="text-foreground text-sm text-center md:text-left">
              Balance the mind. Empower the path.
            </p>
          </div>

          <div className="flex flex-col gap-3 items-center md:items-start">
            <h2 className="text-foreground font-semibold mb-2">Επικοινωνία</h2>
            <a href={contact.phone.href} className="flex min-h-11 items-center gap-2 text-cta-text hover:underline transition-colors">
              <Phone size={16} />
              <span>{contact.phone.display}</span>
            </a>
            <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-2 text-foreground hover:text-foreground transition-colors">
              <Mail size={16} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
            <a href={contact.mapsLink} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 text-foreground hover:text-foreground transition-colors">
              <MapPin size={16} aria-hidden="true" />
              <span>{contact.address.full}</span>
            </a>
            <div className="flex items-start gap-2 text-foreground">
              <Clock size={16} className="mt-1 shrink-0" aria-hidden="true" />
              <div>
                {contact.hours.map((h) => (
                  <p key={h.days}>{h.days}: {h.time}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 items-center md:items-start">
            <h2 className="text-foreground font-semibold mb-2">Ακολουθήστε μας</h2>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/gravity_center25" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex min-h-11 min-w-11 items-center justify-center text-foreground hover:text-cta-text transition-colors">
                <Instagram size={22} aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/groups/1291275665934673/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex min-h-11 min-w-11 items-center justify-center text-foreground hover:text-cta-text transition-colors">
                <Facebook size={22} aria-hidden="true" />
              </a>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="mt-2 cta-glow bg-cta text-cta-foreground font-bold px-6 py-3 rounded-xl shadow-lg shadow-cta/20 hover:scale-105 transition-all duration-300 text-center"
            >
              Κλείστε Ραντεβού
            </button>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-foreground text-sm">
          © {new Date().getFullYear()} Gravity — Κέντρο Ειδικών Θεραπειών
        </div>
      </div>
      <ContactModal open={modalOpen} onOpenChange={setModalOpen} />
    </footer>
  );
};

export default Footer;
