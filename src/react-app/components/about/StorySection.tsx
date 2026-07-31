import { Code2, Users, Globe, Award } from 'lucide-react';

const stats = [
  { icon: Code2, value: '10+', label: 'Years of Excellence' },
  { icon: Users, value: '50+', label: 'Team Members' },
  { icon: Globe, value: '12', label: 'Countries Served' },
  { icon: Award, value: '100+', label: 'Projects Delivered' },
];

export default function StorySection() {
  return (
    <section id="story" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800/50 to-slate-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-6">
              A Team Passionate About{' '}
              <span className="text-primary">Digital Innovation</span>
            </h2>
            
            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                Founded in 2014, ARSKD Technologies began with a simple mission: to help businesses 
                harness the power of technology to solve real-world problems. What started as a 
                small team of passionate developers has grown into a full-service digital 
                transformation partner.
              </p>
              <p>
                Today, we work with enterprises across 12 countries, delivering custom software 
                solutions that drive growth and efficiency. Our expertise spans web development, 
                mobile applications, cloud infrastructure, AI/ML, and enterprise solutions.
              </p>
              <p>
                What sets us apart is our commitment to understanding your business first. We don't 
                just write code—we engineer solutions that align with your strategic goals and 
                deliver measurable results.
              </p>
            </div>
            
            {/* Certifications */}
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700 text-sm text-slate-300">
                ISO 27001 Certified
              </div>
              <div className="px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700 text-sm text-slate-300">
                AWS Partner
              </div>
              <div className="px-4 py-2 bg-slate-800/50 rounded-lg border border-slate-700 text-sm text-slate-300">
                Google Cloud Partner
              </div>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="relative group p-6 bg-slate-800/30 rounded-2xl border border-slate-700/50 hover:border-primary/50 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-slate-400 text-sm">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
