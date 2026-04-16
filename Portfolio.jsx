import { useEffect, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    { id: 1, category: 'branding', title: 'TechVision Rebrand', desc: 'Complete brand identity overhaul for leading tech startup.', color: 'cyan', icon: 'branding' },
    { id: 2, category: 'web', title: 'FinanceHub Platform', desc: 'Modern fintech dashboard with real-time analytics.', color: 'purple', icon: 'web' },
    { id: 3, category: 'marketing', title: 'EcoLife Campaign', desc: 'Sustainable brand campaign reaching 2M+ audience.', color: 'green', icon: 'marketing' },
    { id: 4, category: 'branding', title: 'Flavor Fusion', desc: 'Restaurant chain branding with mouth-watering visuals.', color: 'orange', icon: 'branding' },
    { id: 5, category: 'web', title: 'ArtGallery Virtual', desc: 'Immersive 3D gallery experience for modern art.', color: 'pink', icon: 'web' },
    { id: 6, category: 'marketing', title: 'SoundWave Launch', desc: 'Viral marketing campaign for music streaming app.', color: 'yellow', icon: 'marketing' }
  ];

  const filteredProjects = activeFilter === 'all' ? projects : projects.filter(p => p.category === activeFilter);

  useEffect(() => {
    // Portfolio Cards Entrance Animation
    gsap.utils.toArray('.portfolio-card').forEach((card, i) => {
      gsap.from(card, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
        }
      });
    });
  }, [activeFilter]);

  const handleFilter = (filter) => {
    setActiveFilter(filter);
  };

  return (
    <div className="bg-animated min-h-screen">
      {/* Grid Lines */}
      <div className="grid-lines"></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Our <span className="text-cyan-400 text-glow">Work</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Explore our latest projects and see how we've helped brands achieve digital excellence.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              className={`filter-btn ${activeFilter === 'all' ? 'active' : ''} glass px-6 py-2 rounded-full text-sm font-medium`}
              onClick={() => handleFilter('all')}
            >
              All Projects
            </button>
            <button
              className={`filter-btn ${activeFilter === 'branding' ? 'active' : ''} glass px-6 py-2 rounded-full text-sm font-medium`}
              onClick={() => handleFilter('branding')}
            >
              Branding
            </button>
            <button
              className={`filter-btn ${activeFilter === 'web' ? 'active' : ''} glass px-6 py-2 rounded-full text-sm font-medium`}
              onClick={() => handleFilter('web')}
            >
              Web Design
            </button>
            <button
              className={`filter-btn ${activeFilter === 'marketing' ? 'active' : ''} glass px-6 py-2 rounded-full text-sm font-medium`}
              onClick={() => handleFilter('marketing')}
            >
              Marketing
            </button>
          </div>

          {/* Portfolio Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div key={project.id} className="portfolio-card glass rounded-3xl overflow-hidden">
                <div className={`aspect-[4/3] bg-gradient-to-br from-${project.color}-500/20 to-${project.color === 'cyan' ? 'blue' : project.color === 'purple' ? 'pink' : project.color === 'green' ? 'teal' : project.color === 'orange' ? 'red' : project.color === 'pink' ? 'rose' : 'amber'}-600/20 relative`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg className={`w-24 h-24 text-${project.color}-400/50`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {project.icon === 'branding' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>}
                      {project.icon === 'web' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>}
                      {project.icon === 'marketing' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path>}
                    </svg>
                  </div>
                  <div className="overlay">
                    <span className={`text-${project.color}-400 text-sm font-medium mb-2`}>{project.category.charAt(0).toUpperCase() + project.category.slice(1)}</span>
                    <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-300 text-sm">{project.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}