import Navbar from '../components/Navbar';
import Footer from '@/react-app/components/Footer';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import { ArrowRight, Code, Cpu, Cloud, Smartphone, Palette, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router';

export default function ServicesPage() {
  const DetailedServices = [
    {
      icon: Code,
      title: 'Custom Software Development',
      description: 'Full-cycle enterprise software tailored to your specific business workflows, built with high performance and security.',
      capabilities: ['Microservices Architecture', 'Enterprise API Integration', 'Legacy System Modernization', 'Real-time Event Streaming'],
    },
    {
      icon: Cloud,
      title: 'Cloud & Infrastructure Solutions',
      description: 'Cloud architecture design, multi-cloud management, zero-downtime migrations, and automated DevOps pipelines.',
      capabilities: ['AWS / GCP / Azure Migration', 'Kubernetes Orchestration', 'Infrastructure as Code (Terraform)', 'Cost & Security Optimization'],
    },
    {
      icon: Cpu,
      title: 'Artificial Intelligence & ML',
      description: 'Transform raw data into predictive assets with custom LLM fine-tuning, automated NLP agents, and machine learning.',
      capabilities: ['Custom LLM & Agent Pipelines', 'Computer Vision Systems', 'Predictive Data Analytics', 'Automated Workflow AI'],
    },
    {
      icon: Smartphone,
      title: 'Mobile & Cross-Platform Apps',
      description: 'High-performance native and hybrid mobile applications for iOS and Android with smooth UI micro-interactions.',
      capabilities: ['React Native & Flutter Apps', 'Offline-First Synchronization', 'Biometric & Push Notifications', 'App Store Publishing'],
    },
    {
      icon: Palette,
      title: 'UI/UX Experience Design',
      description: 'User-centered interface design systems, interactive prototypes, and modern aesthetic designs that convert.',
      capabilities: ['Design System Architecture', 'Wireframing & Prototyping', 'Accessibility Compliance (WCAG)', 'User Journey Mapping'],
    },
    {
      icon: ShieldCheck,
      title: 'Cybersecurity & DevOps Compliance',
      description: 'End-to-end security audits, automated vulnerability scanning, zero-trust network access, and compliance hardening.',
      capabilities: ['HIPAA / SOC2 Hardening', 'Automated Penetration Audits', 'CI/CD Vulnerability Scanning', 'Zero-Trust Architecture'],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between">
      <Navbar />

      <main className="pt-28 pb-16">
        {/* Hero Banner */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 mb-4">
            Capabilities & Solutions
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
            End-to-End <span className="text-gradient">Engineering Services</span>
          </h1>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            We deliver state-of-the-art software products, intelligent automation, cloud scalability, 
            and modern UI experiences tailored to accelerate your business growth.
          </p>
        </div>

        {/* Detailed Services Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DetailedServices.map((service, index) => (
              <div 
                key={index}
                className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/60 hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center text-primary mb-6">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="border-t border-slate-700/60 pt-4 mb-6">
                    <span className="text-xs uppercase tracking-wider font-semibold text-slate-300 block mb-3">Key Capabilities:</span>
                    <ul className="space-y-2">
                      {service.capabilities.map((cap, i) => (
                        <li key={i} className="text-xs text-slate-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {cap}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-accent transition-colors pt-2 group"
                >
                  Inquire for Project
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Embedded Services Overview & Why Choose Us */}
        <ServicesSection />
        <WhyChooseUsSection />
      </main>

      <Footer />
    </div>
  );
}
