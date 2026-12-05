import React from 'react';
import Reveal from './Reveal';
import SealStamp from './SealStamp';
import chefImg from '../assets/chef.webp';

const History = () => {
  return (
    <section id="history" className="py-24 sm:py-32 bg-paper border-b border-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Portrait du Chef au wok — plein cadre propre sans artifice */}
          <Reveal className="lg:col-span-5">
            <figure>
              <div className="aspect-[3/4] w-full overflow-hidden bg-lacquer">
                <img
                  src={chefImg}
                  alt="Le Chef du Mandarin Saint-Germain saisissant un plat au wok à feu vif"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[center_22%] transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3.5 pt-3 border-t border-rule flex items-baseline justify-between gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Fig. 01 · En cuisine
                </span>
                <span className="text-xs text-ink-muted italic">
                  La flamme du wok, rue de Montfaucon.
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Récit éditorial */}
          <Reveal className="lg:col-span-7 lg:pt-6" delay={100}>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion mb-5">
              01 / La Maison · Depuis 1981
            </p>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] text-ink font-medium leading-[1.05] tracking-tight mb-10">
              Un héritage culinaire{' '}
              <span className="italic font-normal text-ink-soft block sm:inline">
                transmis avec passion
              </span>
            </h2>

            <div className="space-y-6 text-ink-soft text-base sm:text-lg leading-[1.75] max-w-2xl">
              <p className="first-letter:float-left first-letter:font-serif first-letter:text-[3.5rem] first-letter:leading-[0.82] first-letter:pr-2 first-letter:pt-0.5 first-letter:text-vermilion first-letter:font-semibold">
                Depuis 1981, Le Mandarin vous accueille au cœur de Saint-Germain-des-Prés,
                à quelques pas du marché et du métro Mabillon, pour vous faire découvrir les
                saveurs d'Asie dans une salle feutrée et fidèle à son esprit d'origine.
              </p>

              <p>
                La famille Lam vous propose une cuisine thaïlandaise et chinoise modernisée,
                où les herbes aromatiques, les épices fraîchement travaillées et les fruits
                exotiques donnent aux recettes de la maison un goût franc et inoubliable.
              </p>

              <p className="font-serif italic text-2xl text-ink pt-2">
                « Nous vous souhaitons un bon repas. »
              </p>
            </div>

            {/* Trois repères discrets façon revue */}
            <dl className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-rule max-w-xl">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted mb-1">
                  Fondation
                </dt>
                <dd className="font-serif text-3xl text-ink font-semibold">1981</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted mb-1">
                  Cuisine
                </dt>
                <dd className="font-serif text-3xl text-ink font-semibold">Minute</dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.16em] text-ink-muted mb-1">
                  Quartier
                </dt>
                <dd className="font-serif text-3xl text-ink font-semibold">Paris VIᵉ</dd>
              </div>
            </dl>

            {/* Signature familiale + sceau */}
            <div className="mt-10 pt-8 border-t border-rule flex items-center justify-between gap-6 max-w-xl">
              <div>
                <p className="font-serif text-2xl text-ink font-medium italic">
                  La Famille Lam
                </p>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-ochre mt-1">
                  Fondateurs &amp; Maîtres Restaurateurs
                </p>
              </div>
              <SealStamp size="md" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default History;
