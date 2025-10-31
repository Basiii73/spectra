import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import Logo from './Logo';

const Header: React.FC = () => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 px-3 transition-colors duration-300 ${
      isActive ? 'text-sky-400' : 'text-slate-300 hover:text-white'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 bg-slate-900/40 backdrop-blur-lg border-b border-slate-700/50 rounded-b-2xl px-6">
          <Link to="/" className="flex items-center gap-3">
            <Logo className="w-10 h-10 text-sky-500" />
            <span className="text-2xl font-bold text-white tracking-wider">Spectra Creative</span>
          </Link>
          <div className="hidden md:flex items-center space-x-4 text-lg">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Our Work
            </NavLink>
            <NavLink to="/packages" className={navLinkClass}>
              Packages
            </NavLink>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
