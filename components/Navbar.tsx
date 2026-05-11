'use client';

import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Visa', href: '#visa' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="#home" className="group flex items-center outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg">
              <svg viewBox="0 -2 260 84" className="h-14 sm:h-16 w-auto transition-transform duration-300 group-hover:scale-105" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Orbit paths */}
                <path d="M 75 8 A 32 32 0 0 0 43 40" fill="none" stroke="#FF6600" strokeWidth="3" />
                <path d="M 75 8 A 32 32 0 1 1 43 40" fill="none" stroke={scrolled ? '#212121' : '#FFFFFF'} strokeWidth="3" className="transition-colors duration-300" />
                
                {/* Orbit Nodes */}
                <circle cx="75" cy="8" r="5" fill="#FF6600" />
                <circle cx="75" cy="72" r="5" fill="#FF6600" />
                
                {/* Circuit Lines */}
                <g fill="white" strokeWidth="3">
                  <path d="M 28.5 25 L 45 25" stroke="#FF6600" />
                  <circle cx="25" cy="25" r="4" stroke="#FF6600" />
                  
                  <path d="M 18.5 32 L 45 32" stroke="#FF6600" />
                  <circle cx="15" cy="32" r="4" stroke="#FF6600" />

                  <path d="M 23 40 L 45 40" stroke="#FF6600" strokeLinecap="round" />

                  <path d="M 18.5 48 L 45 48" stroke={scrolled ? '#212121' : '#FFFFFF'} className="transition-colors duration-300" />
                  <circle cx="15" cy="48" r="4" stroke={scrolled ? '#212121' : '#FFFFFF'} className="transition-colors duration-300" />
                  
                  <path d="M 28.5 55 L 45 55" stroke={scrolled ? '#212121' : '#FFFFFF'} className="transition-colors duration-300" />
                  <circle cx="25" cy="55" r="4" stroke={scrolled ? '#212121' : '#FFFFFF'} className="transition-colors duration-300" />
                </g>

                {/* Orange Box */}
                <rect x="35" y="15" width="80" height="50" rx="6" fill="#FF6600" />
                
                {/* TnT Text */}
                <text x="75" y="52" fill="white" stroke="white" strokeWidth="1" fontSize="36" fontWeight="900" fontFamily="sans-serif" textAnchor="middle" letterSpacing="-0.5">TnT</text>

                {/* Projukti Text */}
                <text x="120" y="52" fill="#FF6600" stroke="#FF6600" strokeWidth="1" fontSize="36" fontWeight="900" fontFamily="sans-serif" textAnchor="start" letterSpacing="-0.5">Projukti</text>
              </svg>
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wider transition-all duration-200 ${
                  scrolled 
                    ? 'text-gray-800 hover:text-orange-600' 
                    : 'text-gray-100 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex">
            <Link 
              href="#contact" 
              className="inline-flex items-center px-5 py-2 border border-transparent text-sm font-bold uppercase tracking-wider rounded-full shadow-md text-white bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-all hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Get Service
              <ArrowRight className="ml-2 -mr-1 h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none p-2 ${
                scrolled ? 'text-gray-700 hover:text-orange-500' : 'text-gray-200 hover:text-white'
              }`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden shadow-lg absolute w-full"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4">
                <Link 
                  href="#contact" 
                  onClick={() => setIsOpen(false)}
                  className="w-full flex justify-center items-center px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-orange-500 hover:bg-orange-600"
                >
                  Book Consultation
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
