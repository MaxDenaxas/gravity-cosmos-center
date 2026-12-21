import { Link } from "react-router-dom";
import Navigation from "../components/Navigation";
import TopBar from "../components/TopBar";
import Footer from "../components/Footer";
import CallBar from "../components/CallBar";

const NotFound = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#4B2E83] via-[#5C3D96] to-[#6E4FAA] relative overflow-hidden">
      <TopBar />
      <Navigation />

      <main className="relative z-10 flex flex-1 items-center justify-center py-20">
        <div className="container mx-auto px-4 text-center">
          <p className="text-6xl md:text-8xl font-bold text-cta-text mb-4" aria-hidden="true">404</p>
          <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-8">
            Η σελίδα δεν βρέθηκε
          </h1>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center text-cta-text hover:text-cta-text/80 underline font-medium transition-colors"
          >
            Επιστροφή στην Αρχική
          </Link>
        </div>
      </main>

      <Footer />
      <CallBar />
    </div>
  );
};

export default NotFound;
