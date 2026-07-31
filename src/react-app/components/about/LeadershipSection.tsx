import { Linkedin, Twitter, Mail } from 'lucide-react';

const leaders = [
  {
    name: 'Rajesh Kumar',
    role: 'Chief Executive Officer',
    bio: 'Visionary leader with 20+ years in enterprise software. Former VP at leading tech firms.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
  },
  {
    name: 'Sarah Chen',
    role: 'Chief Technology Officer',
    bio: 'Tech innovator specializing in cloud architecture and AI solutions. PhD in Computer Science.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face',
  },
  {
    name: 'Michael Anderson',
    role: 'Chief Operating Officer',
    bio: 'Operations expert with a track record of scaling tech companies globally.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  },
  {
    name: 'Priya Sharma',
    role: 'VP of Engineering',
    bio: 'Engineering leader passionate about building high-performance teams and elegant solutions.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
  },
];

export default function LeadershipSection() {
  return (
    <section id="team" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800/30 to-slate-900" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Leadership</span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-4">
            Meet Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Our leadership team brings decades of combined experience in technology, 
            business strategy, and innovation.
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <div
              key={index}
              className="group relative"
            >
              <div className="relative bg-slate-800/50 rounded-3xl border border-slate-700/50 overflow-hidden hover:border-primary/50 transition-all duration-300">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                  
                  {/* Social links overlay */}
                  <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                      <Twitter className="w-4 h-4" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-primary hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-1">{leader.name}</h3>
                  <p className="text-primary text-sm font-medium mb-3">{leader.role}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{leader.bio}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
