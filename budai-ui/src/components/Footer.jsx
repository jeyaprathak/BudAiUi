import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 py-12 md:py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" fill="currentColor" className="text-black"/>
                </svg>
              </div>
              <span className="text-xl font-bold">
                Bud <span className="text-orange-500">AI</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Welcome to the future, Bud AI World, where human ingenuity meets AI brilliance. Get ready to embrace marketing services & solutions that break molds & blow minds.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Services</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#services" className="hover:text-white transition">Services</a></li>
              <li><a href="#solutions" className="hover:text-white transition">Solutions</a></li>
              <li><a href="#careers" className="hover:text-white transition">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#contact" className="hover:text-white transition">Contact Us</a></li>
            </ul>
          </div>

          {/* Gallery */}
          <div>
            <h4 className="font-bold mb-4 text-lg">Gallery</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#gallery" className="hover:text-white transition">AI Gallery</a></li>
              <li><a href="#blogs" className="hover:text-white transition">AI Blogs</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>Copyright © Bud 2026</p>
          <div className="flex items-center space-x-4">
            <a href="#terms" className="hover:text-white transition">Terms & Conditions</a>
            <span>|</span>
            <a href="#privacy" className="hover:text-white transition">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;