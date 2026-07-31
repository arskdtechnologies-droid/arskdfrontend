import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';
import { HeartPulse, Landmark, ShoppingBag, GraduationCap, Factory, Truck, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router';

export default function IndustriesPage() {
  const industries = [
    {
      icon: HeartPulse,
      name: 'Healthcare & Life Sciences',
      tagline: 'HIPAA-compliant telehealth, EHR integration, and medical diagnostic analytics.',
      highlights: ['Telehealth & Video Consultations', 'Medical IoT Device Synchronization', 'HIPAA & GDPR Data Compliance', 'AI Patient Diagnostics Assistance'],
    },
    {
      icon: Landmark,
      name: 'FinTech & Banking',
      tagline: 'Secure transaction gateways, real-time fraud detection, and regulatory automation.',
      highlights: ['Sub-10ms Fraud Detection Models', 'PCI-DSS Compliant Payments', 'Automated Credit Risk Scoring', 'Decentralized Ledger Solutions'],
    },
    {
      icon: ShoppingBag,
      name: 'E-Commerce & Retail',
      tagline: 'High-speed omnichannel platforms, smart inventory, and AI recommendation engines.',
      highlights: ['Headless E-Commerce Microservices', 'Real-time Multi-Warehouse Sync', 'AI Personalization Algorithms', 'Mobile POS Integration'],
    },
    {
      icon: GraduationCap,
      name: 'EdTech & Learning',
      tagline: 'Interactive virtual classrooms, learning analytics, and course management systems.',
      highlights: ['Gamified Learning Portals', 'Live Interactive Whiteboards', 'Student Performance Analytics', 'Multi-tenant LMS Systems'],
    },
    {
      icon: Factory,
      name: 'Smart Manufacturing & IoT',
      tagline: 'Predictive equipment maintenance, supply chain tracking, and IoT analytics.',
      highlights: ['IoT Sensor Telemetry Pipelines', 'Predictive Equipment Maintenance', 'Supply Chain Visibility', 'Automated Factory Dashboards'],
    },
    {
      icon: Truck,
      name: 'Logistics & Supply Chain',
      tagline: 'Fleet management, real-time GPS asset tracking, and route optimization.',
      highlights: ['Automated Dynamic Route Planning', 'Real-time GPS Fleet Telemetry', 'Warehouse Inventory Automation', 'Driver Mobile Applications'],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20 mb-4">
            Domain Expertise
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            Transforming Industry <span className="text-gradient">Domains</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            We partner with enterprises and fast-growing disruptors across mission-critical industries, 
            combining deep domain knowledge with cutting-edge tech architectures.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {industries.map((ind, i) => (
            <div
              key={i}
              className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/60 hover:border-primary/50 transition-all duration-300 backdrop-blur-xl shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 via-accent/20 to-emerald-500/20 border border-white/10 flex items-center justify-center text-primary">
                    <ind.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">{ind.name}</h3>
                    <p className="text-sm text-slate-400">{ind.tagline}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {ind.highlights.map((item, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors pt-4 border-t border-slate-700/60"
              >
                Discuss Industry Solution
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
