import Navbar from '@/react-app/components/Navbar';
import Footer from '@/react-app/components/Footer';
import AboutHero from '@/react-app/components/about/AboutHero';
import StorySection from '@/react-app/components/about/StorySection';
import MissionVisionValues from '@/react-app/components/about/MissionVisionValues';
import LeadershipSection from '@/react-app/components/about/LeadershipSection';
import TimelineSection from '@/react-app/components/about/TimelineSection';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-900">
      <Navbar />
      <AboutHero />
      <StorySection />
      <MissionVisionValues />
      <LeadershipSection />
      <TimelineSection />
      <Footer />
    </div>
  );
}
