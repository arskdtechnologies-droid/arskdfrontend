import { Rocket, Users, Globe, Award, Building, Zap } from 'lucide-react';

const milestones = [
  {
    year: '2014',
    title: 'Company Founded',
    description: 'ARSKD Technologies was founded with a vision to transform businesses through technology.',
    icon: Rocket,
  },
  {
    year: '2016',
    title: 'First Major Enterprise Client',
    description: 'Secured our first Fortune 500 client, marking our entry into enterprise solutions.',
    icon: Building,
  },
  {
    year: '2018',
    title: 'Team Expansion',
    description: 'Grew to 25+ team members and opened our second office location.',
    icon: Users,
  },
  {
    year: '2020',
    title: 'Global Expansion',
    description: 'Extended our services to clients across Europe and Asia-Pacific regions.',
    icon: Globe,
  },
  {
    year: '2022',
    title: 'ISO 27001 Certification',
    description: 'Achieved ISO 27001 certification, demonstrating our commitment to security.',
    icon: Award,
  },
  {
    year: '2024',
    title: 'AI & Cloud Leadership',
    description: 'Became recognized leaders in AI integration and cloud transformation solutions.',
    icon: Zap,
  },
];

export default function TimelineSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-slate-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Our Journey</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
            A Decade of <span className="text-primary">Innovation</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            From humble beginnings to global recognition, here's how we've grown over the years.
          </p>
        </div>
        
        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-primary via-accent to-primary/20 hidden md:block" />
          
          <div className="space-y-12">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              const isEven = index % 2 === 0;
              
              return (
                <div
                  key={index}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'md:text-right' : 'md:text-left'}`}>
                    <div
                      className={`p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-primary/50 transition-all duration-300 ${
                        isEven ? 'md:ml-auto' : 'md:mr-auto'
                      } max-w-md`}
                    >
                      <span className="text-primary font-bold text-lg">{milestone.year}</span>
                      <h3 className="text-xl font-bold text-white mt-2 mb-2">{milestone.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{milestone.description}</p>
                    </div>
                  </div>
                  
                  {/* Center icon */}
                  <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Spacer for alignment */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
        
        {/* CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-gradient-to-r from-primary/10 via-slate-800/50 to-accent/10 rounded-2xl border border-slate-700/50">
            <p className="text-slate-300">
              Ready to write the next chapter with us?
            </p>
            <a
              href="/contact"
              className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-xl hover:opacity-90 transition-opacity"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
