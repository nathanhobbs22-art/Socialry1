import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar = () => (
  <nav className="bg-white sticky top-0 z-50 border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-24">
        <div className="flex-shrink-0 flex items-center">
          <Link to="/" className="text-3xl font-serif font-bold text-gray-900 tracking-tight">
            The Socialry
          </Link>
        </div>
        <div className="hidden md:flex space-x-12">
          <a href="/#packages" className="text-gray-500 hover:text-socialry-pink font-sans text-sm tracking-widest uppercase transition-colors">Packages</a>
          <a href="/#gallery" className="text-gray-500 hover:text-socialry-pink font-sans text-sm tracking-widest uppercase transition-colors">Gallery</a>
          <a href="/#faq" className="text-gray-500 hover:text-socialry-pink font-sans text-sm tracking-widest uppercase transition-colors">FAQ</a>
          <Link to="/checkout" className="px-8 py-3 bg-gray-900 text-white text-sm tracking-widest uppercase hover:bg-socialry-pink transition-colors duration-300">
            Book Now
          </Link>
        </div>
      </div>
    </div>
  </nav>
);

export const Footer = () => {
  // Import icons locally or pass them? 
  // To avoid circular deps or missing imports, I'll re-import icons here.
  // But wait, I need to make sure I have the icons.
  // I will just copy the component code and imports.
  return (
    <footer className="bg-white text-gray-900 py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-serif font-bold mb-4">
              The Socialry
            </h3>
            <p className="text-gray-500 font-light text-sm leading-relaxed">Making memories in Mooresville & Lake Norman, one yard at a time.</p>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest mb-4">Contact</h4>
            <p className="text-gray-500 font-light text-sm mb-1">hello@thesocialry.com</p>
            <p className="text-gray-500 font-light text-sm">Mooresville, NC</p>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest mb-4">Follow Us</h4>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-900 hover:text-white transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-100 pt-6 text-center text-gray-400 text-[10px] font-light tracking-wider">
          &copy; {new Date().getFullYear()} The Socialry Signs. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
