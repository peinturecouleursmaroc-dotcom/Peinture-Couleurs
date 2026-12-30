import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Trends from '@/components/Trends';
import Realisations from '@/components/Realisations';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function App() {
  return (
    <div className="min-h-screen bg-cream font-body">
      <Header />
      <main>
        <Hero />
        <Services />
        <Trends />
        <Realisations />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
