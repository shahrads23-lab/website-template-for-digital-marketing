import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  useEffect(() => {
    // Animate counter elements when they come into view
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'));
      gsap.to(counter, {
        innerHTML: target,
        duration: 2,
        snap: { innerHTML: 1 },
        ease: 'power2.out',
        scrollTrigger: {
          trigger: counter,
          start: 'top 80%',
        }
      });
    });

    // Animate timeline items with staggered entrance
    gsap.utils.toArray('.timeline-item').forEach((item, i) => {
      gsap.to(item, {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: i * 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
        }
      });
    });

    // Add parallax effect to value cards
    gsap.utils.toArray('.value-card').forEach((card, i) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay: i * 0.1,
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
        }
      });
    });
  }, []);

  return (
    <div className="bg-animated min-h-screen">
      {/* Grid Lines */}
      <div className="grid-lines"></div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              About <span className="text-cyan-400 text-glow">NEXUS</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              We're a team of digital innovators, creative thinkers, and data-driven strategists dedicated to transforming brands for the future.
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-20">
            <div className="glass rounded-2xl p-8 text-center value-card">
              <div className="text-4xl font-bold text-cyan-400 mb-2 text-glow counter" data-target="7">0</div>
              <div className="text-gray-400">Years of Excellence</div>
            </div>
            <div className="glass rounded-2xl p-8 text-center value-card">
              <div className="text-4xl font-bold text-cyan-400 mb-2 text-glow counter" data-target="500">0</div>
              <div className="text-gray-400">Projects Completed</div>
            </div>
            <div className="glass rounded-2xl p-8 text-center value-card">
              <div className="text-4xl font-bold text-cyan-400 mb-2 text-glow counter" data-target="50">0</div>
              <div className="text-gray-400">Team Members</div>
            </div>
            <div className="glass rounded-2xl p-8 text-center value-card">
              <div className="text-4xl font-bold text-cyan-400 mb-2 text-glow counter" data-target="30">0</div>
              <div className="text-gray-400">Countries Served</div>
            </div>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-white">Our Story</h2>
              <p className="text-gray-400 text-lg leading-relaxed">
                Founded in 2020, NEXUS Digital began with a simple mission: to bridge the gap between creative excellence and measurable results. What started as a small team of three has grown into a global agency serving Fortune 500 companies and innovative startups alike.
              </p>
              <p className="text-gray-400 text-lg leading-relaxed">
                We believe in the power of data-informed creativity. Every campaign we create is backed by deep analytics, user research, and a relentless pursuit of innovation.
              </p>
              <div className="flex gap-4 pt-4">
                <Link to="/services" className="btn-cyan px-6 py-3 rounded-full">Our Services</Link>
                <Link to="/portfolio" className="glass px-6 py-3 rounded-full text-white hover:bg-white/10 transition-all">View Work</Link>
              </div>
            </div>
            <div className="relative">
              <div className="glass rounded-3xl p-2 glow-cyan">
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 flex items-center justify-center">
                  <svg className="w-32 h-32 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">Our Core Values</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="glass rounded-2xl p-8 value-card">
                <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Innovation First</h3>
                <p className="text-gray-400">We push boundaries and embrace emerging technologies to keep our clients ahead of the curve.</p>
              </div>
              <div className="glass rounded-2xl p-8 value-card">
                <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Client Partnership</h3>
                <p className="text-gray-400">We don't just work for you; we work with you. Your success is our shared mission.</p>
              </div>
              <div className="glass rounded-2xl p-8 value-card">
                <div className="w-14 h-14 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Results Driven</h3>
                <p className="text-gray-400">Every strategy, every creative decision is measured by its impact on your bottom line.</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="relative">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">Our Journey</h2>
            <div className="space-y-8">
              <div className="timeline-item glass rounded-2xl p-6 flex items-start gap-6 opacity-0 -translate-x-10">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 glow-cyan">
                  <span className="text-cyan-400 font-bold">2020</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">The Beginning</h3>
                  <p className="text-gray-400">NEXUS Digital founded with a team of 3 passionate marketers in San Francisco.</p>
                </div>
              </div>
              <div className="timeline-item glass rounded-2xl p-6 flex items-start gap-6 opacity-0 -translate-x-10">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 glow-cyan">
                  <span className="text-cyan-400 font-bold">2022</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Rapid Expansion</h3>
                  <p className="text-gray-400">Grew to 25 team members and opened offices in New York and London.</p>
                </div>
              </div>
              <div className="timeline-item glass rounded-2xl p-6 flex items-start gap-6 opacity-0 -translate-x-10">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 glow-cyan">
                  <span className="text-cyan-400 font-bold">2024</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">AI Integration</h3>
                  <p className="text-gray-400">Pioneered AI-driven marketing strategies, increasing client ROI by 300%.</p>
                </div>
              </div>
              <div className="timeline-item glass rounded-2xl p-6 flex items-start gap-6 opacity-0 -translate-x-10">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 glow-cyan">
                  <span className="text-cyan-400 font-bold">2027</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Global Leader</h3>
                  <p className="text-gray-400">Recognized as #1 Digital Marketing Agency with 500+ successful campaigns.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}