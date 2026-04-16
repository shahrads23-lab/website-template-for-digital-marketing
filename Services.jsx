import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  useEffect(() => {
    // Service Cards Entrance Animation
    gsap.utils.toArray('.service-card').forEach((card, i) => {
      gsap.from(card, {
        y: 50,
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

    // Process Cards Animation
    gsap.utils.toArray('.glass.rounded-2xl.p-6.text-center').forEach((card, i) => {
      gsap.from(card, {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        delay: i * 0.15,
        ease: 'back.out(1.7)',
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
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white">
              Our <span className="text-cyan-400 text-glow">Services</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Comprehensive digital solutions tailored to accelerate your growth and dominate your market.
            </p>
          </div>

          {/* Services Bento Grid */}
          <div className="bento-grid mb-20">
            {/* Large Item - SEO */}
            <div className="bento-item large glass rounded-3xl p-8 service-card">
              <div className="service-icon w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white">SEO & Content Strategy</h3>
              <p className="text-gray-400 mb-6 text-lg">Dominate search rankings with our AI-enhanced SEO strategies. From technical optimization to content creation, we ensure your brand gets discovered by the right audience.</p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Technical SEO Audits
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Content Optimization
                </li>
                <li className="flex items-center gap-3 text-gray-300">
                  <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                  Link Building & Authority
                </li>
              </ul>
            </div>

            {/* Social Media */}
            <div className="bento-item glass rounded-3xl p-6 service-card">
              <div className="service-icon w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Social Media</h3>
              <p className="text-gray-400 text-sm">Build engaged communities that convert followers into customers.</p>
            </div>

            {/* Email Marketing */}
            <div className="bento-item glass rounded-3xl p-6 service-card">
              <div className="service-icon w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Email Marketing</h3>
              <p className="text-gray-400 text-sm">Automated campaigns that nurture leads and drive conversions.</p>
            </div>

            {/* Brand Identity */}
            <div className="bento-item glass rounded-3xl p-6 service-card">
              <div className="service-icon w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Brand Identity</h3>
              <p className="text-gray-400 text-sm">Create memorable brand experiences with stunning visual design.</p>
            </div>

            {/* Web Development */}
            <div className="bento-item glass rounded-3xl p-6 service-card">
              <div className="service-icon w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Web Development</h3>
              <p className="text-gray-400 text-sm">High-performance websites built with cutting-edge technology.</p>
            </div>

            {/* Analytics */}
            <div className="bento-item glass rounded-3xl p-6 service-card">
              <div className="service-icon w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Analytics & AI</h3>
              <p className="text-gray-400 text-sm">Data-driven insights powered by artificial intelligence.</p>
            </div>
          </div>

          {/* Process Section */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-center mb-12 text-white">Our Process</h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="glass rounded-2xl p-6 text-center relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-cyan-500 text-black font-bold flex items-center justify-center">1</div>
                <h3 className="text-xl font-bold mt-4 mb-2 text-white">Discovery</h3>
                <p className="text-gray-400 text-sm">Deep dive into your brand, goals, and target audience.</p>
              </div>
              <div className="glass rounded-2xl p-6 text-center relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-cyan-500 text-black font-bold flex items-center justify-center">2</div>
                <h3 className="text-xl font-bold mt-4 mb-2 text-white">Strategy</h3>
                <p className="text-gray-400 text-sm">Data-driven roadmap tailored to your objectives.</p>
              </div>
              <div className="glass rounded-2xl p-6 text-center relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-cyan-500 text-black font-bold flex items-center justify-center">3</div>
                <h3 className="text-xl font-bold mt-4 mb-2 text-white">Execution</h3>
                <p className="text-gray-400 text-sm">Flawless implementation with attention to detail.</p>
              </div>
              <div className="glass rounded-2xl p-6 text-center relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 rounded-full bg-cyan-500 text-black font-bold flex items-center justify-center">4</div>
                <h3 className="text-xl font-bold mt-4 mb-2 text-white">Optimize</h3>
                <p className="text-gray-400 text-sm">Continuous improvement based on performance data.</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="glass rounded-3xl p-12 text-center glow-cyan">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Ready to Transform Your Digital Presence?</h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">Let's discuss how our services can help you achieve your business goals.</p>
            <Link to="/contact" className="btn-cyan px-8 py-4 rounded-full text-lg inline-flex items-center gap-2">
              Start Your Project
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}