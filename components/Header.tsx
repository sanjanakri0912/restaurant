
import React, { useState } from 'react';

const NavLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} className="text-brand-dark hover:text-brand-primary transition-colors duration-300">
    {children}
  </a>
);

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 right-0 z-50 p-4">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex items-center justify-between bg-brand-light/80 backdrop-blur-sm rounded-full py-3 px-8 shadow-lg">
          <div className="flex items-center">
            <a href="#" className="text-2xl font-serif font-bold text-brand-dark">
              Restaurant
            </a>
          </div>
          <nav className="hidden lg:flex items-center space-x-8">
            <NavLink href="#">Home</NavLink>
            <NavLink href="#menu">Menu</NavLink>
            <NavLink href="#about">About</NavLink>
            <NavLink href="#gallery">Gallery</NavLink>
            <NavLink href="#contact">Contact</NavLink>
          </nav>
          <div className="flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-brand-dark focus:outline-none"
              aria-label="Open menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
              </svg>
            </button>
          </div>
        </div>
         {isOpen && (
          <div className="lg:hidden mt-4 bg-white rounded-lg shadow-xl">
            <nav className="flex flex-col items-center p-4 space-y-4">
              <NavLink href="#">Home</NavLink>
              <NavLink href="#menu">Menu</NavLink>
              <NavLink href="#about">About</NavLink>
              <NavLink href="#gallery">Gallery</NavLink>
              <NavLink href="#contact">Contact</NavLink>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
