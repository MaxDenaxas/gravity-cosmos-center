import { MapPin, Clock, Phone } from 'lucide-react';
import Layout from '../components/Layout';
import { contact } from '../data/contact';

const Location = () => {
  return (
    <Layout>

      <div className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Πού Βρισκόμαστε
            </h1>
            <div className="flex justify-center items-center gap-2 mb-8">
              <MapPin className="text-cta" size={32} />
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/15">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="text-foreground space-y-6">
                  <h2 className="text-3xl font-bold text-cta-text">
                    Βρείτε μας εύκολα
                  </h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <MapPin className="text-cta mt-1 shrink-0" size={20} aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-lg">Διεύθυνση</h3>
                        <p className="text-foreground">{contact.address.full}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Clock className="text-cta mt-1 shrink-0" size={20} aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-lg">Ώρες Λειτουργίας</h3>
                        {contact.hours.map((h) => (
                          <p key={h.days} className="text-foreground">{h.days}: {h.time}</p>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                      <Phone className="text-cta mt-1 shrink-0" size={20} aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold text-lg">Επικοινωνία</h3>
                        <p className="text-foreground flex items-center gap-1">Τηλ: <a href={contact.phone.href} className="inline-flex min-h-11 items-center px-1 hover:text-foreground transition-colors">{contact.phone.display}</a></p>
                        <p className="text-foreground">Email: <a href={`mailto:${contact.email}`} className="hover:text-foreground transition-colors">{contact.email}</a></p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="bg-white/5 p-4 rounded-xl">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d69755.64156794568!2d23.669682941734706!3d38.03020273303993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87ddef92aeaaa92f%3A0x9ab4d46e4308c3a4!2zzprOlc6dzqTOoc6fIM6VzpnOlM6ZzprOqc6dIM6YzpXOoc6RzqDOlc6ZzqnOnSBHUkFWSVRZ!5e0!3m2!1sel!2sgr!4v1774894543936!5m2!1sel!2sgr"
                      width="100%" 
                      height="450" 
                      style={{ border: 0, borderRadius: '8px' }}
                      allowFullScreen
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Gravity Location"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Location;
