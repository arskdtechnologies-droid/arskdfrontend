import { Target, Eye, Heart, Shield, Lightbulb, Users, Rocket, CheckCircle } from 'lucide-react';

const values = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We embrace new technologies and creative approaches to solve complex problems.',
  },
  {
    icon: Shield,
    title: 'Integrity',
    description: 'We operate with transparency, honesty, and ethical standards in everything we do.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'We work as partners with our clients, fostering open communication and teamwork.',
  },
  {
    icon: Rocket,
    title: 'Excellence',
    description: 'We strive for the highest quality in our code, design, and client interactions.',
  },
];

export default function MissionVisionValues() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-900" />
      
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {/* Mission */}
          <div className="relative p-8 bg-gradient-to-br from-primary/10 to-slate-800/50 rounded-3xl border border-primary/20 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
            
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-slate-300 leading-relaxed">
                To empower businesses worldwide with innovative, scalable, and secure technology 
                solutions that drive digital transformation and sustainable growth. We are committed 
                to delivering exceptional value through cutting-edge software engineering and 
                unwavering dedication to our clients' success.
              </p>
              
              <ul className="mt-6 space-y-3">
                {['Deliver innovative solutions', 'Drive measurable business outcomes', 'Foster long-term partnerships'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-400">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Vision */}
          <div className="relative p-8 bg-gradient-to-br from-accent/10 to-slate-800/50 rounded-3xl border border-accent/20 overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500" />
            
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-accent/20 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-slate-300 leading-relaxed">
                To be the global leader in digital transformation, recognized for our technical 
                excellence, innovative spirit, and the tangible impact we create for our clients. 
                We envision a future where every business, regardless of size, has access to 
                world-class technology solutions.
              </p>
              
              <ul className="mt-6 space-y-3">
                {['Global technology leadership', 'Innovation-driven culture', 'Accessible technology for all'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-400">
                    <CheckCircle className="w-5 h-5 text-accent shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Core Values */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700 mb-4">
            <Heart className="w-4 h-4 text-primary" />
            <span className="text-slate-300 text-sm font-medium">What Drives Us</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Our Core Values</h2>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div
                key={index}
                className="relative p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-primary/50 transition-all duration-300 group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="relative text-center">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
