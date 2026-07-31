import { ArrowRight, Target, Lightbulb, Users, Globe2 } from 'lucide-react';
import { Link } from 'react-router';

const highlights = [
  {
    icon: Target,
    title: 'Our Mission',
    description: 'To empower businesses with innovative technology solutions that drive growth and operational excellence.',
  },
  {
    icon: Lightbulb,
    title: 'Our Vision',
    description: 'To be the most trusted technology partner for enterprises navigating digital transformation.',
  },
  {
    icon: Users,
    title: 'Our Team',
    description: '50+ certified engineers, architects, and designers passionate about solving complex challenges.',
  },
  {
    icon: Globe2,
    title: 'Global Reach',
    description: 'Serving clients across North America, Europe, and Asia-Pacific from our offices worldwide.',
  },
];

export default function AboutSection() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        {/* Diagonal lines pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `repeating-linear-gradient(
              -45deg,
              transparent,
              transparent 40px,
              rgba(255,255,255,0.1) 40px,
              rgba(255,255,255,0.1) 41px
            )`,
          }}
        />
        
        {/* Gradient orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-sm text-primary font-medium">Who We Are</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              Engineering the Future of{' '}
              <span className="text-gradient">Digital Business</span>
            </h2>
            
            <p className="text-lg text-slate-300 mb-6 leading-relaxed">
              ARSKD Technologies is a full-service software development company specializing in 
              enterprise solutions, cloud infrastructure, and AI-powered applications. Since 2014, 
              we've helped startups and Fortune 500 companies transform their operations through technology.
            </p>
            
            <p className="text-slate-400 mb-8 leading-relaxed">
              Our approach combines deep technical expertise with a genuine understanding of business 
              challenges. We don't just build software—we architect solutions that scale with your 
              ambitions and adapt to evolving market demands.
            </p>
            
            {/* Key stats inline */}
            <div className="flex flex-wrap gap-8 mb-8 pb-8 border-b border-slate-700/50">
              <div>
                <div className="text-3xl font-bold text-gradient">2014</div>
                <div className="text-sm text-slate-400">Founded</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">50+</div>
                <div className="text-sm text-slate-400">Team Members</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-gradient">12</div>
                <div className="text-sm text-slate-400">Countries Served</div>
              </div>
            </div>
            
            <Link 
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-primary text-primary font-medium rounded-full hover:bg-primary hover:text-white transition-all duration-300 group"
            >
              Learn More About Us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          {/* Right side - Visual grid */}
          <div className="relative">
            {/* Main visual container */}
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 via-accent/20 to-emerald-500/20 rounded-3xl blur-2xl opacity-50" />
              
              {/* Highlights grid */}
              <div className="relative grid grid-cols-2 gap-4">
                {highlights.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div 
                      key={item.title}
                      className={`group relative bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-5 transition-all duration-500 hover:border-primary/50 hover:bg-slate-800 ${
                        index === 1 ? 'translate-y-6' : index === 3 ? 'translate-y-6' : ''
                      }`}
                    >
                      {/* Icon */}
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary to-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                      
                      {/* Corner accent */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-3xl rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                  );
                })}
              </div>
              
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 lg:-right-8 bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg shadow-primary/30 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                ISO 27001 Certified
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
