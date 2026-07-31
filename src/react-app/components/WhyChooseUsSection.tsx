import { Clock, CheckCircle, HeartHandshake, Headphones, Zap, ShieldCheck } from 'lucide-react';

const stats = [
  {
    icon: Clock,
    value: '10+',
    label: 'Years Experience',
    description: 'A decade of delivering excellence in software solutions',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: CheckCircle,
    value: '100+',
    label: 'Projects Delivered',
    description: 'Successfully completed projects across industries',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: HeartHandshake,
    value: '99%',
    label: 'Client Satisfaction',
    description: 'Clients who recommend our services to others',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Headphones,
    value: '24/7',
    label: 'Support',
    description: 'Round-the-clock technical assistance when you need it',
    color: 'from-purple-500 to-violet-500',
  },
  {
    icon: Zap,
    value: 'Agile',
    label: 'Development',
    description: 'Iterative sprints for faster time-to-market delivery',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: ShieldCheck,
    value: 'Secure',
    label: 'Solutions',
    description: 'Enterprise-grade security built into every solution',
    color: 'from-indigo-500 to-blue-500',
  },
];

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const Icon = stat.icon;
  
  return (
    <div 
      className="group relative"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Card */}
      <div className="relative h-full bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 transition-all duration-500 hover:border-slate-600 hover:shadow-2xl overflow-hidden">
        {/* Background gradient glow */}
        <div className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${stat.color} opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-500`} />
        
        {/* Icon */}
        <div className={`relative inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${stat.color} mb-4 shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        
        {/* Value */}
        <div className={`relative text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
          {stat.value}
        </div>
        
        {/* Label */}
        <div className="relative text-lg font-semibold text-white mb-2">
          {stat.label}
        </div>
        
        {/* Description */}
        <p className="relative text-sm text-slate-400 leading-relaxed">
          {stat.description}
        </p>
        
        {/* Decorative corner line */}
        <div className={`absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      </div>
    </div>
  );
}

export default function WhyChooseUsSection() {
  return (
    <section className="relative py-24 bg-slate-900 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm text-emerald-400 font-medium">Why Partner With Us</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Choose <span className="text-gradient">ARSKD</span>
          </h2>
          
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            We combine technical excellence with a client-first approach to deliver 
            solutions that exceed expectations and drive real business results.
          </p>
        </div>
        
        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} stat={stat} index={index} />
          ))}
        </div>
        
        {/* Bottom highlight */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 px-8 py-6 bg-gradient-to-r from-slate-800/50 to-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i} 
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-slate-800 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="text-white font-semibold">Join 50+ Companies</div>
                <div className="text-sm text-slate-400">Who trust ARSKD Technologies</div>
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-slate-700" />
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="text-white font-semibold ml-1">4.9/5</span>
              <span className="text-slate-400 text-sm">Rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
