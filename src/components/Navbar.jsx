import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from './icons';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'La Maison', href: '#history' },
    { name: 'La Carte', href: '#menu' },
    { name: 'Atmosphère', href: '#gallery' },
    { name: "Livre d'Or", href: '#reviews' },
    { name: 'Carnet Pratique', href: '#contact' },
  ];

  const isSolid = isScrolled || isMobileMenuOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-editorial ${
        isSolid
          ? 'bg-paper/95 backdrop-blur-md border-b border-rule py-3.5'
          : 'bg-gradient-to-b from-lacquer/75 via-lacquer/35 to-transparent py-5'
      }`}
    >
      <nav
        aria-label="Navigation principale"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between"
      >
        <a
          href="#hero"
          className={`flex items-baseline gap-2.5 transition-colors ${
            isSolid ? 'text-ink' : 'text-paper'
          }`}
        >
          <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight leading-none">
            Le Mandarin
          </span>
          <span
            className={`font-mono text-xs uppercase tracking-[0.2em] hidden sm:inline ${
              isSolid ? 'text-ink-muted' : 'text-paper/75'
            }`}
          >
            1981
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative text-xs uppercase tracking-[0.16em] font-medium transition-colors py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 hover:after:w-full after:transition-all after:duration-300 ${
                isSolid
                  ? 'text-ink-soft hover:text-ink after:bg-vermilion'
                  : 'text-paper/90 hover:text-paper after:bg-paper'
              }`}
            >
              {link.name}
            </a>
          ))}

          <a
            href="tel:0143290714"
            className={`inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors ${
              isSolid
                ? 'bg-vermilion text-paper hover:bg-vermilion-dark'
                : 'border border-paper/60 text-paper hover:bg-paper hover:text-lacquer'
            }`}
          >
            <Phone size={13} aria-hidden="true" />
            <span>Réserver</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`lg:hidden p-2 -mr-2 transition-colors ${
            isSolid ? 'text-ink hover:text-vermilion' : 'text-paper hover:text-paper/75'
          }`}
          aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-editorial bg-paper ${
          isMobileMenuOpen ? 'max-h-[420px] border-t border-rule' : 'max-h-0'
        }`}
      >
        <div className="px-6 py-6 flex flex-col divide-y divide-rule">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-3.5 font-serif text-xl text-ink hover:text-vermilion transition-colors flex items-center justify-between"
            >
              <span>{link.name}</span>
            </a>
          ))}
          <div className="pt-5">
            <a
              href="tel:0143290714"
              className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-vermilion text-paper hover:bg-vermilion-dark transition-colors text-xs uppercase tracking-[0.18em] font-medium"
            >
              <Phone size={14} aria-hidden="true" />
              <span>Réserver · 01 43 29 07 14</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
