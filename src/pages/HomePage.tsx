import { FloatingWhatsApp } from '../components/layout/FloatingWhatsApp';
import { Footer } from '../components/layout/Footer';
import { Header } from '../components/layout/Header';
import { About } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { HeroSection } from '../components/sections/HeroSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';

export const HomePage: React.FC = () => (
  <>
    <Header />
    <main>
      <HeroSection />
      <ServicesSection />
      <About />
      <TestimonialsSection />
      <ContactSection />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </>
);
