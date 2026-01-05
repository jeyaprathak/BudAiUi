import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" fill="currentColor" className="text-black"/>
              </svg>
            </div>
            <span className="text-xl md:text-2xl font-bold">
              Bud <span className="text-orange-500">AI</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <a href="#services" className="text-sm hover:text-orange-500 transition">Services</a>
            <a href="#solutions" className="text-sm hover:text-orange-500 transition">Solutions</a>
            <a href="#gallery" className="text-sm hover:text-orange-500 transition">AI Gallery</a>
            <a href="#blogs" className="text-sm hover:text-orange-500 transition">Blogs</a>
            <a href="#faq" className="text-sm hover:text-orange-500 transition">FAQ</a>
          </div>

          {/* CTA Buttons Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="bg-orange-600 hover:bg-orange-700 px-5 py-2 rounded-full text-sm font-medium transition">
              Book A Demo
            </button>
            <button className="border border-white hover:bg-white hover:text-black px-5 py-2 rounded-full text-sm font-medium transition">
              Contact
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 space-y-3 border-t border-gray-800">
            <a href="#services" className="block py-2 hover:text-orange-500">Services</a>
            <a href="#solutions" className="block py-2 hover:text-orange-500">Solutions</a>
            <a href="#gallery" className="block py-2 hover:text-orange-500">AI Gallery</a>
            <a href="#blogs" className="block py-2 hover:text-orange-500">Blogs</a>
            <a href="#faq" className="block py-2 hover:text-orange-500">FAQ</a>
            <button className="w-full bg-orange-600 hover:bg-orange-700 px-5 py-2.5 rounded-full mt-4">
              Book A Demo
            </button>
            <button className="w-full border border-white hover:bg-white hover:text-black px-5 py-2.5 rounded-full">
              Contact
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;