import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ParticleBackground from '../components/ParticleBackground';
import CursorGlow from '../components/CursorGlow';

export default function Home() {
  useEffect(() => {
    // GSAP animations
    gsap.registerPlugin();

    // Animate hero text elements with stagger
    gsap.to('.hero-text', {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out',
      delay: 0.5
    });

    // Animate counter elements
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: 'power2.out',
        delay: 1.5,
        onUpdate: function() {
          counter.innerHTML = Math.ceil(this.targets()[0].innerHTML);
        }
      });
    });
  }, []);

  return (
    <div className="bg-animated min-h-screen">
      <CursorGlow />
      <ParticleBackground />

      {/* Grid Lines */}
      <div className="grid-lines"></div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="hero-text glass inline-flex items-center gap-2 px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span className="text-cyan-400 text-sm font-medium">#1 Digital Agency 2027</span>
              </div>

              <h1 className="hero-text text-5xl md:text-7xl font-bold leading-tight text-white">
                We Craft <br />
                <span className="text-cyan-400 text-glow">Digital Future</span>
              </h1>

              <p className="hero-text text-lg text-gray-300 max-w-xl leading-relaxed">
                Transform your brand with AI-powered strategies and creative excellence. We build digital experiences that captivate and convert.
              </p>

              <div className="hero-text flex flex-wrap gap-4">
                <Link to="/contact" className="btn-cyan px-8 py-4 rounded-full text-lg inline-flex items-center gap-2">
                  Start Project
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </Link>
                <Link to="/portfolio" className="glass px-8 py-4 rounded-full text-lg text-white hover:bg-white/10 transition-all inline-flex items-center gap-2">
                  View Work
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                  </svg>
                </Link>
              </div>

              <div className="hero-text flex items-center gap-8 pt-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-cyan-400 text-glow counter" data-target="500">0</div>
                  <div className="text-sm text-gray-400 mt-1">Clients</div>
                </div>
                <div className="w-px h-12 bg-gray-700"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-cyan-400 text-glow counter" data-target="98">0</div>
                  <div className="text-sm text-gray-400 mt-1">Success %</div>
                </div>
                <div className="w-px h-12 bg-gray-700"></div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-cyan-400 text-glow counter" data-target="150">0</div>
                  <div className="text-sm text-gray-400 mt-1">Awards</div>
                </div>
              </div>
            </div>

            {/* Right Content - 3D Visual */}
            <div className="relative floating">
              <div className="glass rounded-3xl p-8 card-3d glow-cyan">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%2300f0ff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-30"></div>
                  <svg className="w-48 h-48 text-cyan-400 drop-shadow-[0_0_30px_rgba(0,240,255,0.5)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                  </svg>
                </div>

                {/* Floating Stats Cards */}
                <div className="absolute -top-4 -right-4 glass rounded-xl p-4 glow-cyan">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path>
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Growth</div>
                      <div className="text-lg font-bold text-cyan-400">+247%</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 glass rounded-xl p-4 glow-cyan">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                      </svg>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400">Users</div>
                      <div className="text-lg font-bold text-cyan-400">12.5K</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>
    </div>
  );
}