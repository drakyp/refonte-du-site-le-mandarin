import React, { useState, useEffect } from 'react';
import Reveal from './Reveal';
import { X, ChevronLeft, ChevronRight } from './icons';
import exterieur from '../assets/exterieur.webp';
import bar from '../assets/bar.webp';
import ambiance6 from '../assets/ambiance-6.webp';
import vins from '../assets/vins.webp';
import mediaImg from '../assets/Media.webp';
import salade from '../assets/salade.webp';
import ambiance5 from '../assets/ambiance-5.webp';
import dessert from '../assets/dessert.webp';

const photos = [
  {
    src: exterieur,
    fig: 'Fig. 02',
    caption: 'Façade & terrasse, 5 Rue de Montfaucon',
    span: 'md:col-span-5',
    aspect: 'aspect-[4/5]',
  },
  {
    src: bar,
    fig: 'Fig. 03',
    caption: 'Assiettes de partage & douceurs à table',
    span: 'md:col-span-4 md:mt-14',
    aspect: 'aspect-[4/5]',
  },
  {
    src: vins,
    fig: 'Fig. 04',
    caption: 'Sélection de vins de la maison',
    span: 'md:col-span-3',
    aspect: 'aspect-[3/4]',
  },
  {
    src: ambiance5,
    fig: 'Fig. 05',
    caption: 'Grande tablée garnie de spécialités',
    span: 'md:col-span-4',
    aspect: 'aspect-[4/5]',
  },
  {
    src: mediaImg,
    fig: 'Fig. 06',
    caption: 'Dîner intimiste en salle feutrée',
    span: 'md:col-span-4 md:-mt-8',
    aspect: 'aspect-[4/5]',
  },
  {
    src: ambiance6,
    fig: 'Fig. 07',
    caption: 'Partage & verres entre amis',
    span: 'md:col-span-4 md:mt-8',
    aspect: 'aspect-[4/5]',
  },
  {
    src: salade,
    fig: 'Fig. 08',
    caption: 'Salade fraîcheur aux herbes asiatiques',
    span: 'md:col-span-6',
    aspect: 'aspect-[5/4]',
  },
  {
    src: dessert,
    fig: 'Fig. 09',
    caption: 'Douceurs & desserts maison',
    span: 'md:col-span-6',
    aspect: 'aspect-[5/4]',
  },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % photos.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section id="gallery" className="py-24 sm:py-32 bg-paper-alt/65 border-y border-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-16 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-rule">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion mb-4">
                03 / Planche Contact · La Salle &amp; La Table
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] text-ink font-medium leading-[1.04] tracking-tight">
                L'Atmosphère{' '}
                <span className="italic font-normal text-ink-soft">du Mandarin</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-ink-muted text-sm sm:text-base leading-relaxed max-w-md lg:ml-auto">
                Un décor chaleureux et intemporel, à deux pas du marché Saint-Germain. Cliquez sur une photographie pour l'agrandir.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Planche contact asymétrique */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-12 items-start">
          {photos.map((item, idx) => (
            <Reveal key={item.fig} delay={(idx % 3) * 60} className={item.span}>
              <figure>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className={`group block w-full overflow-hidden bg-paper-deep text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-vermilion ${item.aspect}`}
                  aria-label={`Agrandir : ${item.caption}`}
                >
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </button>
                <figcaption className="mt-3 pt-2.5 border-t border-rule flex items-baseline justify-between gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted shrink-0">
                    {item.fig}
                  </span>
                  <span className="text-xs text-ink-soft text-right">
                    {item.caption}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Visionneuse éditoriale (Lightbox) */}
      {selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[selectedIndex].caption}
          className="fixed inset-0 z-50 bg-lacquer/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between mb-4 text-paper/80">
              <span className="font-mono text-xs uppercase tracking-[0.2em]">
                {photos[selectedIndex].fig} · {selectedIndex + 1} / {photos.length}
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="p-2 text-paper/80 hover:text-paper transition-colors"
                aria-label="Fermer la visionneuse"
              >
                <X size={24} />
              </button>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length)}
                className="p-2 sm:p-3 text-paper/75 hover:text-paper transition-colors shrink-0"
                aria-label="Photographie précédente"
              >
                <ChevronLeft size={28} />
              </button>

              <img
                src={photos[selectedIndex].src}
                alt={photos[selectedIndex].caption}
                className="max-h-[75vh] max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % photos.length)}
                className="p-2 sm:p-3 text-paper/75 hover:text-paper transition-colors shrink-0"
                aria-label="Photographie suivante"
              >
                <ChevronRight size={28} />
              </button>
            </div>

            <p className="mt-4 font-serif italic text-lg text-paper/90 text-center">
              {photos[selectedIndex].caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
