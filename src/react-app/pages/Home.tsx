import Navbar from '@/react-app/components/Navbar';
import HeroSection from '@/react-app/components/HeroSection';
import ServicesSection from '@/react-app/components/ServicesSection';
import WhyChooseUsSection from '@/react-app/components/WhyChooseUsSection';
import AboutSection from '@/react-app/components/AboutSection';
import Footer from '@/react-app/components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <Footer />
    </div>
  );
}
