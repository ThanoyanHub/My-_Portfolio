import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navLinks = [
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-[100] top-0 left-0">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <div className="glass-effect rounded-2xl px-4 md:px-6 py-3 flex justify-between items-center border border-white/20 dark:border-white/10">
          <NavLink to="/" className="text-xl font-black tracking-tighter text-blue-500">
            <span className="text-lg font-black tracking-tighter text-blue-300">~/</span> Thanoyan
          </NavLink>

          <div className="hidden md:flex gap-8 font-medium">
            {navLinks.map(link => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `transition-colors hover:text-blue-500 ${isActive ? 'text-blue-500' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
