import { Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { contact } from '../data/contact';

const TopBar = () => {
  return (
    <header className="relative z-10 bg-white/5 backdrop-blur-sm border-b border-white/10">
      <div className="container mx-auto px-4 py-0 md:py-2">
        <div className="flex justify-between items-center text-foreground text-sm">
          <div className="flex items-center gap-1 md:gap-5">
            <a href={contact.phone.href} aria-label={`Καλέστε μας ${contact.phone.display}`} className="flex min-h-11 min-w-11 items-center justify-center gap-2 md:min-h-0 md:min-w-0 md:justify-start hover:text-foreground transition-colors">
              <Phone size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{contact.phone.display}</span>
            </a>
            <a href={`mailto:${contact.email}`} aria-label={`Email ${contact.email}`} className="flex min-h-11 min-w-11 items-center justify-center gap-2 md:min-h-0 md:min-w-0 md:justify-start hover:text-foreground transition-colors">
              <Mail size={14} aria-hidden="true" />
              <span className="hidden sm:inline">{contact.email}</span>
            </a>
          </div>
          <div className="flex gap-1 md:gap-4">
            <a href="https://www.instagram.com/gravity_center25" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex min-h-11 min-w-11 items-center justify-center md:min-h-0 md:min-w-0 hover:text-cta-text transition-colors">
              <Instagram size={16} aria-hidden="true" />
            </a>
            <a href="https://www.facebook.com/groups/1291275665934673/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex min-h-11 min-w-11 items-center justify-center md:min-h-0 md:min-w-0 hover:text-cta-text transition-colors">
              <Facebook size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
