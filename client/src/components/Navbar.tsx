import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Rank', href: '/ranks' },
    { label: 'Galeri', href: '/gallery' },
    { label: 'Top Up', href: '/topup' },
    { label: 'Tentang', href: '/about' },
    { label: 'Aturan', href: '/rules' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-cyan-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 group">
            <img
              src="/images/logo-text.png"
              alt="Narwhall MC"
              className="h-8 w-auto"
            />
            <span className="text-lg font-bold text-cyan-300 group-hover:text-cyan-200 transition-colors">
              Narwhall MC
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 bg-blue-900/50 rounded-full px-2 py-1 border border-cyan-500/30">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full text-cyan-200 hover:bg-cyan-500/20 hover:text-cyan-100 transition-all text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-blue-900/50 transition-colors"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-cyan-300" />
            ) : (
              <Menu className="h-6 w-6 text-cyan-300" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-cyan-500/30 pt-4 animate-in fade-in slide-in-from-top-2 duration-200">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-4 py-2 rounded-lg text-cyan-200 hover:bg-cyan-500/20 hover:text-cyan-100 transition-all"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};
