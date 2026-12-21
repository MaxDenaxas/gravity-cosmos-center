import { Phone, Mail, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import Navigation from '../components/Navigation';
import TopBar from '../components/TopBar';
import Footer from '../components/Footer';
import CallBar from '../components/CallBar';

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4B2E83] via-[#5C3D96] to-[#6E4FAA] relative overflow-hidden">
      <TopBar />
      <Navigation />

      <main className="relative z-10 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Επικοινωνία
            </h1>
            <p className="text-xl text-foreground mb-8">
              Το πρώτο βήμα για να βρείτε την ισορροπία σας
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/15">
              <h2 className="text-3xl font-bold text-foreground mb-8">
                Στοιχεία Επικοινωνίας
              </h2>
              
              <div className="space-y-6">
                <a href="tel:+306981219691" className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                  <Phone className="text-cta" size={24} />
                  <div>
                    <h3 className="text-foreground font-semibold">Τηλέφωνο</h3>
                    <p className="text-foreground">6981219691</p>
                  </div>
                </a>
                
                <a href="mailto:gravity.center25@gmail.com" className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                  <Mail className="text-cta" size={24} />
                  <div>
                    <h3 className="text-foreground font-semibold">Email</h3>
                    <p className="text-foreground">gravity.center25@gmail.com</p>
                  </div>
                </a>
                
                <a href="https://maps.app.goo.gl/oteBKezSZz5gEuJk8" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
                  <MapPin className="text-green-300" size={24} />
                  <div>
                    <h3 className="text-foreground font-semibold">Διεύθυνση</h3>
                    <p className="text-foreground">Σαπφούς 2, Περιστέρι 121 37</p>
                  </div>
                </a>
                
                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
                  <Clock className="text-cta" size={24} aria-hidden="true" />
                  <div>
                    <h3 className="text-foreground font-semibold">Ώρες Λειτουργίας</h3>
                    <p className="text-foreground">Δευτέρα - Παρασκευή: 9:00 - 20:00</p>
                    <p className="text-foreground">Σάββατο: 9:00 - 15:00</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
                  <div className="flex gap-4">
                    <a href="https://www.instagram.com/gravity_center25" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex min-h-11 min-w-11 items-center justify-center text-pink-300 hover:text-pink-200 transition-colors">
                      <Instagram size={24} aria-hidden="true" />
                    </a>
                    <a href="https://www.facebook.com/groups/1291275665934673/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex min-h-11 min-w-11 items-center justify-center text-blue-300 hover:text-blue-200 transition-colors">
                      <Facebook size={24} aria-hidden="true" />
                    </a>
                  </div>
                  <div>
                    <h3 className="text-foreground font-semibold">Κοινωνικά Δίκτυα</h3>
                    <p className="text-foreground">Ακολουθήστε μας στα social media</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <CallBar />
    </div>
  );
};

export default Contact;
