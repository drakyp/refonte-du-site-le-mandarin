import React, { useState } from 'react';
import Reveal from './Reveal';
import OpenStatus from './OpenStatus';
import { Phone, Plus, Minus, ArrowUpRight, Calendar } from './icons';

const faqs = [
  {
    question: 'Quels sont les moyens de paiement acceptés ?',
    answer:
      "Nous acceptons toutes les cartes bancaires (y compris American Express), le paiement sans contact et Alipay, ainsi que les cartes titres-restaurant dématérialisées (nous n'acceptons plus le format papier).",
  },
  {
    question: 'Proposez-vous de la vente à emporter ?',
    answer:
      "Oui, l'ensemble de nos plats à la carte est disponible à emporter sur simple appel téléphonique. Seules nos formules et menus sont réservés au service sur place.",
  },
  {
    question: 'Disposez-vous d’une terrasse ?',
    answer:
      'Oui, aux beaux jours, notre terrasse de la rue de Montfaucon vous accueille pour le déjeuner comme pour le dîner.',
  },
  {
    question: 'Faut-il réserver sa table à l’avance ?',
    answer:
      'La réservation en ligne sur ce site ou par téléphone est conseillée pour le dîner, le week-end et les grandes tablées. Nous accueillons bien sûr aussi les convives de passage selon les disponibilités.',
  },
];

const Contact = ({ onOpenReservation }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  return (
    <section id="contact" className="py-24 sm:py-32 bg-paper-alt/55">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-16">
          <div className="pb-8 border-b border-rule">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion mb-4">
              05 / Carnet Pratique · Accès &amp; Renseignements
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] text-ink font-medium leading-[1.04] tracking-tight">
              Venir nous{' '}
              <span className="italic font-normal text-ink-soft">rendre visite</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Colonne gauche : Coordonnées, Horaires, Métro, CTA */}
          <Reveal className="lg:col-span-6">
            <dl className="divide-y divide-rule border-t border-b border-rule">
              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted pt-1">
                  Adresse
                </dt>
                <dd className="sm:col-span-8">
                  <p className="font-serif text-2xl text-ink font-medium leading-snug">
                    5 Rue de Montfaucon
                  </p>
                  <p className="text-sm text-ink-soft mt-0.5">
                    75006 Paris · Saint-Germain-des-Prés
                  </p>
                  <a
                    href="https://maps.google.com/?q=5+Rue+de+Montfaucon,+75006+Paris"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-vermilion hover:text-vermilion-dark mt-2.5 transition-colors"
                  >
                    <span>Ouvrir dans Google Maps</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted pt-1">
                  Accès Métro
                </dt>
                <dd className="sm:col-span-8 space-y-2.5 text-sm text-ink-soft">
                  <p className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#CEA631] text-ink font-mono text-xs font-medium flex items-center justify-center shrink-0">
                      10
                    </span>
                    <span>
                      <strong className="font-medium text-ink">Mabillon</strong> — à 1 minute à pied
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#C9519A] text-white font-mono text-xs font-medium flex items-center justify-center shrink-0">
                      4
                    </span>
                    <span>
                      <strong className="font-medium text-ink">Saint-Germain-des-Prés</strong> — à 3 minutes
                    </span>
                  </p>
                </dd>
              </div>

              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted pt-1">
                  Horaires
                </dt>
                <dd className="sm:col-span-8 text-sm text-ink-soft">
                  <p className="font-medium text-ink">Mardi au Dimanche</p>
                  <p className="mt-1">Déjeuner : 12h00 – 15h00</p>
                  <p>Dîner : 18h00 – 23h00</p>
                  <p className="text-vermilion font-medium mt-1">Fermé le lundi</p>
                  <OpenStatus variant="paper" />
                </dd>
              </div>

              <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-center">
                <dt className="sm:col-span-4 font-mono text-xs uppercase tracking-[0.16em] text-ink-muted">
                  Réservations
                </dt>
                <dd className="sm:col-span-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenReservation}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-vermilion hover:bg-vermilion-dark text-paper transition-colors text-xs uppercase tracking-[0.18em] font-medium"
                  >
                    <Calendar size={15} aria-hidden="true" />
                    <span>Réserver en ligne</span>
                  </button>
                  <a
                    href="tel:0143290714"
                    className="inline-flex items-center gap-2.5 px-5 py-3.5 border border-rule hover:border-ink text-ink transition-colors text-xs font-mono uppercase tracking-[0.14em]"
                  >
                    <Phone size={14} aria-hidden="true" />
                    <span>01 43 29 07 14</span>
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          {/* Colonne droite : Carte + Questions Pratiques fusionnées */}
          <Reveal className="lg:col-span-6 space-y-12" delay={100}>
            <div className="aspect-[16/10] w-full border border-rule bg-paper overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?q=5%20Rue%20de%20Montfaucon,%2075006%20Paris&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Plan d'accès Le Mandarin Saint-Germain, 5 Rue de Montfaucon, Paris 6e"
                className="w-full h-full grayscale-[20%] contrast-[1.03]"
              />
            </div>

            <div id="faq">
              <h3 className="font-serif text-2xl sm:text-3xl text-ink font-medium mb-4">
                Questions pratiques
              </h3>

              <div className="divide-y divide-rule border-t border-b border-rule">
                {faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left group"
                      >
                        <span className="font-serif text-xl text-ink group-hover:text-vermilion transition-colors font-medium">
                          {faq.question}
                        </span>
                        <span className="text-ink-muted group-hover:text-vermilion transition-colors shrink-0">
                          {isOpen ? <Minus size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="pb-5 text-sm text-ink-soft leading-relaxed pr-6">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
