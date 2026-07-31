import { useEffect, useRef } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/react-app/components/ui/button';

// Floating code block component
function FloatingCodeBlock({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <div 
      className={`absolute glass-dark rounded-lg p-3 font-mono text-xs text-emerald-400 shadow-2xl ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-red-500" />
        <div className="w-2 h-2 rounded-full bg-yellow-500" />
        <div className="w-2 h-2 rounded-full bg-green-500" />
      </div>
      <code className="text-[10px] sm:text-xs">
        <span className="text-blue-400">const</span> <span className="text-white">future</span> = <span className="text-purple-400">await</span><br />
        <span className="text-yellow-300">ARSKD</span>.<span className="text-cyan-400">transform</span>();
      </code>
    </div>
  );
}

// Particle component
function Particle() {
    const size = Math.random() * 4 + 2;
  const left = Math.random() * 100;
  const duration = Math.random() * 20 + 15;
  const delay = Math.random() * 10;
  
  return (
    <div
      className="absolute rounded-full bg-gradient-to-r from-primary to-accent animate-particle"
      style={{
        width: size,
        height: size,
        left: `${left}%`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        opacity: 0.6,
      }}
    />
  );
}

// Network node connection lines
function NetworkLines() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#10B981" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      <line x1="10%" y1="20%" x2="30%" y2="40%" stroke="url(#lineGradient)" strokeWidth="1" />
      <line x1="30%" y1="40%" x2="60%" y2="30%" stroke="url(#lineGradient)" strokeWidth="1" />
      <line x1="60%" y1="30%" x2="85%" y2="50%" stroke="url(#lineGradient)" strokeWidth="1" />
      <line x1="20%" y1="70%" x2="45%" y2="60%" stroke="url(#lineGradient)" strokeWidth="1" />
      <line x1="45%" y1="60%" x2="75%" y2="75%" stroke="url(#lineGradient)" strokeWidth="1" />
      <line x1="30%" y1="40%" x2="45%" y2="60%" stroke="url(#lineGradient)" strokeWidth="1" />
      <circle cx="10%" cy="20%" r="3" fill="#2563EB" className="animate-pulse" />
      <circle cx="30%" cy="40%" r="4" fill="#0EA5E9" className="animate-pulse" />
      <circle cx="60%" cy="30%" r="3" fill="#10B981" className="animate-pulse" />
      <circle cx="85%" cy="50%" r="4" fill="#2563EB" className="animate-pulse" />
      <circle cx="20%" cy="70%" r="3" fill="#0EA5E9" className="animate-pulse" />
      <circle cx="45%" cy="60%" r="4" fill="#10B981" className="animate-pulse" />
      <circle cx="75%" cy="75%" r="3" fill="#2563EB" className="animate-pulse" />
    </svg>
  );
}

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { width, height } = heroRef.current.getBoundingClientRect();
      const x = (clientX / width - 0.5) * 20;
      const y = (clientY / height - 0.5) * 20;
      heroRef.current.style.setProperty('--mouse-x', `${x}px`);
      heroRef.current.style.setProperty('--mouse-y', `${y}px`);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
    >
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div 
          className="absolute w-[600px] h-[600px] -top-48 -left-48 rounded-full bg-gradient-to-r from-blue-600/30 to-cyan-500/20 blur-3xl animate-pulse-glow"
          style={{ transform: 'translate(var(--mouse-x, 0), var(--mouse-y, 0))' }}
        />
        <div 
          className="absolute w-[500px] h-[500px] top-1/2 -right-48 rounded-full bg-gradient-to-r from-emerald-500/20 to-teal-500/30 blur-3xl animate-pulse-glow"
          style={{ animationDelay: '2s' }}
        />
        <div 
          className="absolute w-[400px] h-[400px] -bottom-32 left-1/3 rounded-full bg-gradient-to-r from-primary/20 to-purple-500/20 blur-3xl animate-pulse-glow"
          style={{ animationDelay: '4s' }}
        />
      </div>

      {/* Network lines */}
      <NetworkLines />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <Particle key={i}  />
        ))}
      </div>

      {/* Floating code blocks */}
      <FloatingCodeBlock 
        className="hidden md:block top-32 left-[10%] animate-float opacity-70" 
        delay={0} 
      />
      <FloatingCodeBlock 
        className="hidden lg:block bottom-40 right-[8%] animate-float-delayed opacity-60" 
        delay={3} 
      />

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm text-white/80">Transforming Ideas into Digital Reality</span>
        </div>

        {/* Main heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Engineering{' '}
          <span className="text-gradient">Digital Innovation</span>
          <br />
          for Tomorrow
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
          Empowering businesses with scalable software, intelligent automation, 
          cloud solutions, and digital transformation that drives measurable growth.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-primary via-accent to-emerald-500 hover:opacity-90 text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 hover:scale-105"
          >
            Get Started
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full backdrop-blur-sm"
          >
            <Play className="mr-2 w-5 h-5" />
            Our Services
          </Button>
        </div>

        {/* Stats preview */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {[
            { value: '10+', label: 'Years Experience' },
            { value: '100+', label: 'Projects Delivered' },
            { value: '99%', label: 'Client Satisfaction' },
            { value: '24/7', label: 'Support' },
          ].map((stat, i) => (
            <div 
              key={i} 
              className="glass rounded-2xl p-4 md:p-6 transition-all hover:scale-105 hover:bg-white/15"
            >
              <div className="text-2xl md:text-4xl font-bold text-gradient mb-1">{stat.value}</div>
              <div className="text-xs md:text-sm text-slate-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-400">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-slate-500 flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-slate-400 rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
