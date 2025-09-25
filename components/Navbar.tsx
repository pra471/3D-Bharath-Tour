'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Camera, Home } from 'lucide-react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: '/', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { href: '/map', label: 'Map', icon: <MapPin className="w-4 h-4" /> },
    { href: '/tours', label: 'Tours', icon: <Camera className="w-4 h-4" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full py-4 glass border-b border-white/20">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-8 lg:px-16">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-full bg-heritage-gradient flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
            BD
          </div>
          <div className="hidden sm:block">
            <div className="text-lg font-heading font-bold text-slate-900">Bharat Darshan 3D</div>
            <div className="text-xs text-slate-600">Explore India, One Story at a Time</div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 text-slate-700 hover:text-slate-900 font-medium transition-colors duration-200 relative group"
            >
              {item.icon}
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-heritage-gradient group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-white/20 transition-colors duration-200"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden border-t border-white/20 bg-white/90 backdrop-blur-sm"
          >
            <div className="px-4 py-4 space-y-4">
              {navItems.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center gap-3 text-slate-700 hover:text-slate-900 font-medium py-2 px-3 rounded-lg hover:bg-white/50 transition-colors duration-200"
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}