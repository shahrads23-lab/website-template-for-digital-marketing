import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <NavLink to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center glow-cyan">
              <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">NEXUS</span>
          </NavLink>

          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" className={({ isActive }) => `nav-link text-sm font-medium ${isActive ? 'active' : ''}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link text-sm font-medium ${isActive ? 'active' : ''}`}>About</NavLink>
            <NavLink to="/services" className={({ isActive }) => `nav-link text-sm font-medium ${isActive ? 'active' : ''}`}>Services</NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `nav-link text-sm font-medium ${isActive ? 'active' : ''}`}>Portfolio</NavLink>
            <NavLink to="/team" className={({ isActive }) => `nav-link text-sm font-medium ${isActive ? 'active' : ''}`}>Team</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link text-sm font-medium ${isActive ? 'active' : ''}`}>Contact</NavLink>
          </div>

          <NavLink to="/contact" className="btn-cyan px-6 py-2.5 rounded-full text-sm">
            Get Started
          </NavLink>
        </div>
      </div>
    </nav>
  );
}