import React from 'react';
import Reveal from './Reveal';

const reviews = [
  {
    name: 'Carla Forly',
    meta: 'Avis Google · il y a 5 mois',
    text: "Mention spéciale pour cette adresse désormais incontournable. Un plaisir de se faire servir par Khul qui est aussi drôle que gentil. La cuisine est authentique et délicieuse, un des meilleurs restaurants dans lequel j'ai mangé. Les prix défient toute concurrence, n'importe qui pourra y aller et se sentir à la maison.",
  },
  {
    name: 'Sabine',
    meta: 'Local Guide · il y a 1 an',
    text: "Cela faisait des années que je n'étais pas venue : j'avais pour habitude d'y aller plus jeune avec mes parents. Comme dans mes souvenirs, les plats sont excellents, le service est plutôt rapide. Le poulet coco est à tomber par terre ainsi que les crevettes au basilic. Allez-y les yeux fermés !",
  },
  {
    name: 'Christophe Chleide',
    meta: 'Local Guide · il y a 3 mois',
    text: 'Plats succulents : potage piquant tout en saveur, excellent bœuf basilic pimenté et caramélisé à souhait, très bons raviolis, canard impeccable. Une réussite au niveau de la cuisine et service bien sympathique. À faire et refaire !',
  },
];

const Reviews = () => {
  return (
    <section id="reviews" className="py-24 sm:py-32 bg-paper border-b border-rule">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-8 border-b border-rule">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion mb-4">
                04 / Livre d'Or · Fidèles &amp; Habitués
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] text-ink font-medium leading-[1.04] tracking-tight">
                Ce qu'en disent{' '}
                <span className="italic font-normal text-ink-soft">nos convives</span>
              </h2>
            </div>

            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <div className="inline-flex items-baseline gap-4 pt-4 lg:pt-0 lg:pl-8 lg:border-l border-rule">
                <span className="font-serif text-5xl sm:text-6xl font-semibold text-ink leading-none">
                  4,2
                </span>
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-ochre block">
                    sur 5 · Avis Google
                  </span>
                  <span className="text-xs text-ink-muted block mt-0.5">
                    Retours vérifiés à Paris VIᵉ
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-0 md:divide-x md:divide-rule">
          {reviews.map((review, idx) => (
            <Reveal
              key={review.name}
              delay={idx * 80}
              className="md:px-8 first:md:pl-0 last:md:pr-0 flex flex-col justify-between"
            >
              <div>
                <span
                  aria-hidden="true"
                  className="font-serif text-5xl leading-none text-vermilion/60 block mb-3 select-none"
                >
                  «
                </span>
                <blockquote className="font-serif italic text-xl sm:text-[22px] text-ink leading-relaxed mb-8">
                  {review.text}
                </blockquote>
              </div>

              <footer className="pt-5 border-t border-rule flex items-baseline justify-between gap-4">
                <cite className="not-italic font-sans font-medium text-sm text-ink">
                  {review.name}
                </cite>
                <span className="font-mono text-xs text-ink-muted">
                  {review.meta}
                </span>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
