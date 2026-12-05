import React from 'react';
import SealStamp from './SealStamp';

const Footer = () => {
  return (
    <footer className="bg-lacquer text-paper/80 border-t border-paper/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-paper/15 items-start">
          <div className="md:col-span-5 flex items-start gap-4">
            <SealStamp size="md" tone="dark" className="mt-1" />
            <div>
              <a
                href="#hero"
                className="font-serif text-3xl text-paper font-medium tracking-tight block leading-none"
              >
                Le Mandarin
              </a>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/65 mt-2">
                Saint-Germain · Maison fondée en 1981
              </p>
              <p className="text-sm text-paper/70 mt-4 max-w-xs leading-relaxed">
                5 Rue de Montfaucon, 75006 Paris. Cuisine thaïlandaise et chinoise de la famille Lam.
              </p>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/60 mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#history" className="hover:text-paper transition-colors">
                  La Maison
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-paper transition-colors">
                  La Carte &amp; Formules
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-paper transition-colors">
                  Planche Contact
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-paper transition-colors">
                  Livre d'Or
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-paper transition-colors">
                  Carnet Pratique
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-paper/60 mb-4">
              Service &amp; Réservations
            </p>
            <p className="text-sm text-paper/80 leading-relaxed">
              Ouvert du mardi au dimanche
              <br />
              12h00 – 15h00 &amp; 18h00 – 23h00
              <br />
              <span className="text-paper/60">Fermé le lundi</span>
            </p>
            <a
              href="tel:0143290714"
              className="inline-block mt-4 font-mono text-sm text-paper hover:text-paper/80 border-b border-paper/40 pb-0.5 transition-colors"
            >
              01 43 29 07 14
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs text-paper/60">
          <p>&copy; {new Date().getFullYear()} Le Mandarin Saint-Germain — Tous droits réservés.</p>
          <p>Paris VIᵉ · M° Mabillon</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
