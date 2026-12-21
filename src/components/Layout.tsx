import type { ReactNode } from 'react';
import TopBar from './TopBar';
import Navigation from './Navigation';
import Footer from './Footer';
import CallBar from './CallBar';

interface LayoutProps {
  children: ReactNode;
  /** Διακοσμητικό φόντο πίσω από το περιεχόμενο (π.χ. αστέρια στην αρχική). */
  backdrop?: ReactNode;
}

/**
 * Κοινή διάταξη όλων των σελίδων: φόντο, επάνω μπάρα, μενού, <main>,
 * footer και κουμπί κλήσης για κινητό.
 */
const Layout = ({ children, backdrop }: LayoutProps) => (
  <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#4B2E83] via-[#5C3D96] to-[#6E4FAA] relative overflow-hidden">
    {backdrop}
    <TopBar />
    <Navigation />
    <main className="relative z-10 flex flex-1 flex-col">{children}</main>
    <Footer />
    <CallBar />
  </div>
);

export default Layout;
