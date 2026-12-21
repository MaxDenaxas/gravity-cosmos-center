import Hero from '../components/Hero';
import Navigation from '../components/Navigation';
import TopBar from '../components/TopBar';
import ServicesCloud from '../components/ServicesCloud';
import OurSpaceSection from '../components/OurSpaceSection';
import TherapistsSection from '../components/TherapistsSection';
import Footer from '../components/Footer';
import CallBar from '../components/CallBar';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#4B2E83] via-[#5C3D96] to-[#6E4FAA] relative overflow-hidden">
      {/* Geometric background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-1 h-1 bg-white/30 rounded-full animate-pulse" />
        <div className="absolute top-40 right-20 w-1.5 h-1.5 bg-white/25 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-60 left-1/4 w-1 h-1 bg-cta/30 rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[30%] right-1/3 w-1 h-1 bg-white/30 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-[50%] left-16 w-1.5 h-1.5 bg-white/20 rounded-full animate-pulse" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-[70%] right-10 w-1 h-1 bg-cta/25 rounded-full animate-pulse" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[85%] left-1/3 w-1 h-1 bg-white/25 rounded-full animate-pulse" style={{ animationDelay: '2.5s' }} />
        {/* Orbit rings */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] border border-white/8 rounded-full" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[400px] h-[400px] border border-white/5 rounded-full" />
        <div className="absolute top-[60%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] border border-primary/8 rounded-full" />
      </div>

      <TopBar />
      <Navigation />
      <main>
        <Hero />
        <ServicesCloud />
        <OurSpaceSection />
        <TherapistsSection />
      </main>
      <Footer />

      <CallBar />
    </div>
  );
};

export default Index;
