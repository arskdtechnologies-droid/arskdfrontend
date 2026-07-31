import { ArrowRight, Globe, Building2, Cloud, Brain, Smartphone, GitBranch, Shield, Plug, Palette } from 'lucide-react';
import { Link } from 'react-router';

const services = [
  {
    icon: Globe,
    title: 'Web Development',
    description: 'Corporate websites, e-commerce platforms, admin dashboards, and custom web applications built with modern frameworks.',
    color: 'from-blue-500 to-cyan-500',
    delay: 0,
  },
  {
    icon: Building2,
    title: 'Enterprise Applications',
    description: 'Scalable enterprise solutions including ERP, CRM, and custom business systems tailored to your workflows.',
    color: 'from-purple-500 to-pink-500',
    delay: 0.1,
  },
  {
    icon: Cloud,
    title: 'Cloud Solutions',
    description: 'AWS, Azure, and Google Cloud infrastructure design, migration, and optimization for maximum performance.',
    color: 'from-cyan-500 to-teal-500',
    delay: 0.2,
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    description: 'Intelligent chatbots, generative AI, predictive analytics, NLP, and computer vision solutions.',
    color: 'from-emerald-500 to-green-500',
    delay: 0.3,
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description: 'Native Android & iOS apps plus cross-platform solutions with Flutter and React Native.',
    color: 'from-orange-500 to-red-500',
    delay: 0.4,
  },
  {
    icon: GitBranch,
    title: 'DevOps',
    description: 'CI/CD pipelines, containerization with Docker & Kubernetes, and automated deployment workflows.',
    color: 'from-indigo-500 to-purple-500',
    delay: 0.5,
  },
  {
    icon: Shield,
    title: 'Cyber Security',
    description: 'Security audits, penetration testing, compliance consulting, and secure architecture design.',
    color: 'from-red-500 to-rose-500',
    delay: 0.6,
  },
  {
    icon: Plug,
    title: 'API Development',
    description: 'RESTful and GraphQL APIs, third-party integrations, and microservices architecture.',
    color: 'from-yellow-500 to-orange-500',
    delay: 0.7,
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'User research, wireframing, prototyping, and pixel-perfect interface design that converts.',
    color: 'from-pink-500 to-violet-500',
    delay: 0.8,
  },
];

function ServiceCard({ service }: { service: typeof services[0] }) {
  const Icon = service.icon;
  
  return (
    <div 
      className="group relative bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 transition-all duration-500 hover:bg-slate-800/80 hover:border-slate-600 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
      style={{ animationDelay: `${service.delay}s` }}
    >
      {/* Glow effect on hover */}
      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl`} />
      
      {/* Icon container */}
      <div className={`relative w-14 h-14 rounded-xl bg-gradient-to-r ${service.color} p-[1px] mb-5`}>
        <div className="w-full h-full rounded-xl bg-slate-900 flex items-center justify-center">
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      
      {/* Content */}
      <h3 className="relative text-xl font-semibold text-white mb-3 group-hover:text-gradient transition-all duration-300">
        {service.title}
      </h3>
      <p className="relative text-slate-400 text-sm leading-relaxed mb-5">
        {service.description}
      </p>
      
      {/* Learn More link */}
      <Link 
        to={`/services/${service.title.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
        className="relative inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent transition-colors"
      >
        Learn More
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Link>
      
      {/* Corner decoration */}
      <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${service.color} opacity-5 rounded-bl-[100px] rounded-tr-2xl`} />
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
      
      {/* Grid pattern overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-primary font-medium">What We Offer</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Our <span className="text-gradient">Services</span>
          </h2>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            End-to-end technology solutions designed to accelerate your digital transformation 
            and drive business growth.
          </p>
        </div>
        
        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
        
        {/* CTA */}
        <div className="text-center mt-16">
          <Link 
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-full hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/25"
          >
            Explore All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
