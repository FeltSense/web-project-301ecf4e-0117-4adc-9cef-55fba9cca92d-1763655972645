import React from 'react';

const Navigation = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-20 p-4 lg:p-6">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="text-2xl font-bold text-white tracking-wider hover:text-gray-200 transition-colors duration-300">
          CHIC COUTURE
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex space-x-8">
          <a href="#" className="text-white text-lg font-medium hover:text-gray-200 hover:underline underline-offset-4 transition-all duration-300">Shop New</a>
          <a href="#" className="text-white text-lg font-medium hover:text-gray-200 hover:underline underline-offset-4 transition-all duration-300">Collections</a>
          <a href="#" className="text-white text-lg font-medium hover:text-gray-200 hover:underline underline-offset-4 transition-all duration-300">About Us</a>
          <a href="#" className="text-white text-lg font-medium hover:text-gray-200 hover:underline underline-offset-4 transition-all duration-300">Contact</a>
        </div>

        {/* Mobile Nav (Hamburger Icon) */}
        <div className="lg:hidden">
          <button className="text-white focus:outline-none p-2 rounded-md">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
          {/* A real implementation would involve state to toggle a mobile menu */}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
