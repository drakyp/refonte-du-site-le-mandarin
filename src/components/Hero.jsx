import React from 'react';
import { Phone, ArrowUpRight, Calendar } from './icons';
import OpenStatus from './OpenStatus';
import SealStamp from './SealStamp';
import heroImg from '../assets/ambiance.webp';

const Hero = ({ onOpenReservation }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-between bg-lacquer text-paper overflow-hidden"
    >
      {/* Photographie plein cadre */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Salle intimiste du restaurant Le Mandarin Saint-Germain à Paris 6e"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center"
        />
        {/* Voile directionnel assurant un contraste irréprochable sur la typographie */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(20,18,16,0.58) 0%, rgba(20,18,16,0.38) 42%, rgba(20,18,16,0.88) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(20,18,16,0.72) 0%, rgba(20,18,16,0.22) 55%, rgba(20,18,16,0.15) 100%)',
          }}
        />
      </div>

      {/* Espace réservé pour la barre de navigation fixe */}
      <div className="h-24 shrink-0" aria-hidden="true" />

      {/* Composition éditoriale asymétrique ancrée en bas */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          {/* Bloc titre ancré à gauche */}
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4 mb-6">
              <SealStamp size="sm" tone="dark" />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-paper/85">
                Maison Fondée en 1981 · Saint-Germain-des-Prés
              </p>
            </div>

            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[6.25rem] font-medium tracking-tight leading-[0.94] text-paper mb-6">
              Le Mandarin
              <span className="block italic font-normal text-paper/90 text-4xl sm:text-5xl md:text-6xl mt-2">
                Saint-Germain
              </span>
            </h1>

            <p className="text-paper/85 text-base sm:text-lg max-w-xl leading-relaxed font-normal">
              Une table familiale de la rive gauche où la famille Lam perpétue, depuis plus de quarante ans, une cuisine thaïlandaise et chinoise préparée minute.
            </p>
          </div>

          {/* Bloc actions ancré à droite */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3.5">
            <button
              type="button"
              onClick={onOpenReservation}
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-vermilion hover:bg-vermilion-dark text-paper transition-colors text-xs uppercase tracking-[0.18em] font-medium w-full sm:w-auto lg:w-full max-w-xs"
            >
              <Calendar size={15} aria-hidden="true" />
              <span>Réserver une table</span>
            </button>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-paper/55 text-paper hover:bg-paper hover:text-lacquer transition-colors text-xs uppercase tracking-[0.18em] font-medium w-full sm:w-auto lg:w-full max-w-xs"
            >
              <span>Consulter la carte</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Cartouche éditorial bas */}
      <div className="relative z-10 border-t border-paper/20 bg-lacquer/75 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-4 flex flex-wrap items-center justify-between gap-y-2 gap-x-6">
          <OpenStatus variant="hero" />
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-paper/80">
            5 Rue de Montfaucon, Paris VIᵉ · M° Mabillon
          </p>
          <a
            href="tel:0143290714"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-paper/80 hover:text-paper transition-colors"
          >
            <Phone size={12} aria-hidden="true" />
            <span>01 43 29 07 14</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
