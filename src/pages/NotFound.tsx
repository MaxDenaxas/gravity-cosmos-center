import { Link } from "react-router-dom";
import Layout from "../components/Layout";

const NotFound = () => {
  return (
    <Layout>
      <div className="flex flex-1 items-center justify-center py-20">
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
      </div>
    </Layout>
  );
};

export default NotFound;
