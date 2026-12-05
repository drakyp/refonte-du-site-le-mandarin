import React, { useState } from 'react';
import Reveal from './Reveal';
import { Calendar } from './icons';
import duck from '../assets/duck.webp';
import boeufBasilic from '../assets/boeuf-basilic.webp';
import gambas from '../assets/gambas.webp';
import brochettesPoulet from '../assets/brochettes-poulet.webp';
import nems from '../assets/nems.webp';
import dimsumHakao from '../assets/dimsum-hakao.webp';
import pouletCurry from '../assets/poulet-curry.webp';
import loklak from '../assets/loklak.webp';
import padthai from '../assets/padthai.webp';

const signatureDishes = [
  {
    num: '01',
    title: 'Canard aux 5 Parfums',
    subtitle: 'Signature de la Maison',
    description:
      'Notre recette emblématique rôtie : peau laquée croustillante et chair fondante mijotée au mélange secret des cinq épices traditionnelles.',
    image: duck,
  },
  {
    num: '02',
    title: 'Bœuf Sauté au Basilic Thaï',
    subtitle: 'Wok & Fonte Ardente',
    description:
      'Lamelles de bœuf saisies au wok sur plaque chauffante, parfumées au basilic thaï frais, oignons doux et piments légers.',
    image: boeufBasilic,
  },
  {
    num: '03',
    title: 'Panier Dim Sum : Ha Kao & Siu Mai',
    subtitle: 'Vapeur en Panier Bambou',
    description:
      'Délicats Ha Kao aux crevettes en pâte translucide et Siu Mai savoureux, cuits minute en panier de bambou traditionnel.',
    image: dimsumHakao,
  },
  {
    num: '04',
    title: 'Bœuf Lok Lak Traditionnel',
    subtitle: 'Caramélisé au Wok',
    description:
      'Dés de bœuf tendres marinés et saisis à feu vif, servis sur un lit de salade croquante, oignons et tomates fraîches.',
    image: loklak,
  },
];

const menuCategories = [
  {
    id: 'entrees',
    name: 'Entrées',
    desc: 'Pour éveiller le palais en douceur',
    defaultImage: nems,
    defaultCaption: 'Nems croustillants roulés chaque matin',
    items: [
      {
        name: 'Nems / Pâtés Impériaux Maison',
        detail: 'Galettes de riz dorées roulées chaque matin, herbes fraîches, menthe, batavia & sauce nuoc-mâm',
        image: nems,
      },
      {
        name: 'Brochettes de Poulet à la Citronnelle',
        detail: 'Filets marinés à la citronnelle et épices douces, grillés à la flamme, sauce cacahuète maison',
        image: brochettesPoulet,
      },
      {
        name: 'Rouleaux de Printemps Frais',
        detail: 'Crevettes, vermicelles de riz, menthe fraîche & pousses de soja',
      },
      {
        name: 'Salade de Papaye Verte à la Thaï',
        detail: 'Lamelles croquantes, cacahuètes pilées, piment doux et citron vert',
      },
      {
        name: 'Soupe Pékinoise Piquante & Aigre-Douce',
        detail: 'Bouillon réconfortant au tofu, pousses de bambou et champignons noirs',
      },
      {
        name: 'Soupe Tom Yam aux Crevettes',
        detail: 'Bouillon thaïlandais parfumé à la citronnelle et au lait de coco',
      },
    ],
  },
  {
    id: 'vapeurs',
    name: 'Vapeurs',
    desc: 'Dim sums cuits minute en paniers de bambou',
    defaultImage: dimsumHakao,
    defaultCaption: 'Ha Kao & Siu Mai servis en panier de bambou',
    items: [
      {
        name: 'Ha Kao aux Crevettes',
        detail: 'Raviolis translucides farcis aux crevettes sauvages, cuits minute à la vapeur',
        image: dimsumHakao,
      },
      {
        name: 'Siu Mai au Porc & Champignons',
        detail: 'Bouchées tendres préparées selon la tradition cantonaise',
        image: dimsumHakao,
      },
      {
        name: 'Raviolis Végétariens aux Légumes Croquants',
        detail: 'Chou chinois, carottes fines et champignons parfumés',
      },
      {
        name: 'Grand Assortiment Vapeur Maison',
        detail: 'Dégustation complète des spécialités vapeur de la maison',
        image: dimsumHakao,
      },
    ],
  },
  {
    id: 'plats',
    name: 'Plats Principaux',
    desc: 'Viandes fondantes, poissons et woks ardents',
    defaultImage: duck,
    defaultCaption: 'Canard aux 5 Parfums, peau laquée croustillante',
    items: [
      {
        name: 'Canard Laqué Traditionnel & aux 5 Parfums',
        detail: 'Rôti avec sa peau croustillante, épices de la maison et sauce prune',
        image: duck,
      },
      {
        name: 'Bœuf Sauté au Basilic Thaï sur Plaque',
        detail: 'Saisi à feu vif sur fonte ardente, basilic thaï frais et oignons doux',
        image: boeufBasilic,
      },
      {
        name: 'Bœuf Lok Lak Traditionnel',
        detail: 'Dés de bœuf marinés et caramélisés au wok, salade croquante, oignons & tomates',
        image: loklak,
      },
      {
        name: 'Pad Thaï Maison (Poulet ou Crevettes)',
        detail: 'Nouilles de riz sautées minute au wok, soja, œuf, cacahuètes pilées & citron vert',
        image: padthai,
      },
      {
        name: 'Poulet au Curry & Lait de Coco',
        detail: 'Mijoté dans un curry onctueux au lait de coco, pousses de bambou et feuilles de kaffir',
        image: pouletCurry,
      },
      {
        name: 'Gambas Grillées Maison',
        detail: 'Belles gambas entières grillées minute à la flamme, herbes fraîches et aromates',
        image: gambas,
      },
      {
        name: 'Porc au Caramel à la Vietnamienne',
        detail: 'Mijoté lentement dans un jus réduit au sucre de canne',
      },
      {
        name: 'Porc à la Sauce Aigre-Douce',
        detail: 'Morceaux dorés, ananas frais, poivrons et sauce brillante',
      },
      {
        name: 'Crevettes Sautées Sel & Poivre',
        detail: 'Saisies au wok à feu vif avec ail doré et ciboules fraîches',
      },
    ],
  },
  {
    id: 'accompagnements',
    name: 'Accompagnements',
    desc: 'Riz parfumés et légumes sautés à la flamme',
    defaultImage: padthai,
    defaultCaption: 'Nouilles et garnitures sautées minute au wok',
    items: [
      {
        name: 'Riz Cantonais Maison',
        detail: 'Œuf brouillé, petits pois, ciboulette et effiloché savoureux',
      },
      {
        name: 'Riz Nature au Jasmin',
        detail: "Riz blanc long grain parfumé d'Asie du Sud-Est",
      },
      {
        name: 'Riz Sauté à la Thaïlandaise',
        detail: 'Riz parfumé sauté minute aux petits légumes et arômes thaï',
      },
      {
        name: 'Légumes Chop-Suey',
        detail: 'Sélection de légumes frais de saison croquants sautés au wok',
      },
      {
        name: 'Riz Gluant en Panier Bambou',
        detail: 'Cuit à la vapeur selon la tradition thaïlandaise',
      },
      {
        name: 'Nouilles Sautées Maison',
        detail: 'Wok ardent aux pousses de soja et sauce soja brune',
        image: padthai,
      },
    ],
  },
];

const formulas = [
  {
    num: 'I',
    name: 'Menu Express',
    timing: 'Midi, mardi au vendredi (hors fériés)',
    choice: 'Entrée + Plat ou Plat + Dessert',
    sections: [
      { label: 'Entrée', items: 'Salade chinoise au poulet, Nems chauds, Potage pékinois ou Rouleau de printemps' },
      { label: 'Plat', items: 'Poulet Mandarin, Bœuf aux oignons, Porc aigre-douce ou Plat du jour' },
      { label: 'Garniture', items: 'Riz nature ou Riz cantonais' },
      { label: 'Dessert', items: 'Lychees, Nougats mous au sésame ou Glace (1 boule)' },
    ],
    note: "Pensé pour un déjeuner d'affaires rapide et soigné.",
  },
  {
    num: 'II',
    name: 'Menu Vapeur',
    timing: 'Midi, mardi au vendredi (hors fériés)',
    choice: 'Formule Vapeur Complète',
    sections: [
      { label: 'Vapeurs', items: 'Assortiment de bouchées vapeur maison (Crevettes, Porc, Bœuf)' },
      { label: 'Garniture', items: 'Riz cantonais' },
    ],
    note: 'Une cuisson douce préservant textures et arômes.',
  },
  {
    num: 'III',
    name: 'Menu Thaï',
    timing: 'Midi & soir · Sur place uniquement',
    choice: 'Entrée + Plat ou Plat + Dessert',
    sections: [
      { label: 'Entrée', items: 'Salade thaïlandaise, Soupe de poulet citronnelle ou Nems chauds' },
      { label: 'Plat', items: 'Poulet sauté au basilic, Brochette bœuf thaï, Poulet au citron ou Porc aigre-doux' },
      { label: 'Garniture', items: 'Riz nature ou Riz cantonais' },
      { label: 'Dessert', items: 'Lychees, Nougats mous au sésame ou Glace (1 boule)' },
    ],
    note: "L'équilibre des herbes fraîches et épices douces.",
  },
  {
    num: 'IV',
    name: 'Formule Dégustation',
    timing: "L'Héritage Lam · Tout inclus",
    choice: 'Grand Festin pour la table',
    isSignature: true,
    sections: [
      { label: 'Entrées', items: 'Soupe crevettes citronnelle, Salade bœuf citronnelle, Assortiment vapeur et Nems chauds' },
      { label: 'Plats', items: 'Bœuf sauté basilic sur fonte, Crevettes ail & poivre, Canard aux 5 parfums et Poisson du marché' },
      { label: 'Garnitures', items: 'Riz thaï aux crevettes, Nouilles sautées maison ou Riz nature' },
      { label: 'Desserts', items: 'Dessert du jour, Salade de fruits maison ou Glace au thé vert' },
    ],
    note: 'Le parcours complet des créations de la famille Lam depuis 1981.',
  },
];

const Menu = ({ onOpenReservation }) => {
  const [activeCatId, setActiveCatId] = useState('plats');
  const [hoveredPreview, setHoveredPreview] = useState(null);

  const activeCategory = menuCategories.find((c) => c.id === activeCatId) || menuCategories[0];
  const currentPreview = hoveredPreview || {
    image: activeCategory.defaultImage,
    title: activeCategory.defaultCaption,
  };

  const handleCategoryChange = (catId) => {
    setActiveCatId(catId);
    setHoveredPreview(null);
  };

  return (
    <section id="menu" className="py-24 sm:py-32 bg-paper">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* ============================================================ */}
        {/* PARTIE I : LES SIGNATURES DE LA MAISON                       */}
        {/* ============================================================ */}
        <Reveal className="mb-16 sm:mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-rule">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion mb-4">
                02 / La Carte · Cuisine Fait Maison
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] text-ink font-medium leading-[1.04] tracking-tight">
                Les Signatures{' '}
                <span className="italic font-normal text-ink-soft">de la Maison</span>
              </h2>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <p className="text-ink-muted text-sm sm:text-base leading-relaxed max-w-md lg:ml-auto">
                Quatre assiettes emblématiques préparées à la commande, fidèles aux recettes de la famille Lam.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Mise en page asymétrique des 4 signatures (portrait 4:5 respecté) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12 mb-28 sm:mb-36">
          {signatureDishes.map((dish, idx) => (
            <Reveal
              key={dish.num}
              delay={idx * 70}
              className={idx % 2 === 1 ? 'lg:mt-10' : ''}
            >
              <article className="group flex flex-col">
                <div className="flex items-baseline justify-between mb-3 pb-2 border-b border-rule">
                  <span className="font-mono text-xs text-vermilion font-medium">
                    {dish.num}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    {dish.subtitle}
                  </span>
                </div>

                <div className="aspect-[4/5] w-full overflow-hidden bg-paper-alt mb-5">
                  <img
                    src={dish.image}
                    alt={dish.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                  />
                </div>

                <h3 className="font-serif text-2xl text-ink font-semibold leading-snug mb-2 group-hover:text-vermilion transition-colors">
                  {dish.title}
                </h3>
                <p className="text-ink-muted text-sm leading-relaxed">
                  {dish.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* ============================================================ */}
        {/* PARTIE II : LA CARTE IMPRIMÉE + APERÇU PHOTO INTERACTIF      */}
        {/* ============================================================ */}
        <Reveal className="mb-28 sm:mb-36">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-ink/20">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-ochre mb-2">
                À la Carte
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl text-ink font-medium">
                Sélection de la Carte
              </h3>
            </div>

            {/* Onglets soulignés façon sommaire éditorial */}
            <div
              role="tablist"
              aria-label="Catégories de la carte"
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
              {menuCategories.map((cat) => {
                const isActive = cat.id === activeCatId;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`pb-2 text-xs uppercase tracking-[0.16em] font-medium transition-colors border-b-2 ${
                      isActive
                        ? 'border-vermilion text-ink'
                        : 'border-transparent text-ink-muted hover:text-ink'
                    }`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pt-10 items-start">
            {/* Liste façon menu imprimé */}
            <div className="lg:col-span-7">
              <p className="text-ink-muted text-sm italic mb-6">
                {activeCategory.desc} — survolez ou sélectionnez un plat illustré pour en découvrir l'assiette.
              </p>

              <ul className="divide-y divide-rule border-t border-b border-rule">
                {activeCategory.items.map((item, idx) => {
                  const hasPhoto = Boolean(item.image);
                  const isPreviewed = hasPhoto && currentPreview.title === item.name;
                  return (
                    <li
                      key={item.name}
                      onMouseEnter={() => {
                        if (hasPhoto) setHoveredPreview({ image: item.image, title: item.name });
                      }}
                      onClick={() => {
                        if (hasPhoto) setHoveredPreview({ image: item.image, title: item.name });
                      }}
                      className={`py-5 transition-colors ${
                        hasPhoto ? 'cursor-pointer hover:bg-paper-alt/60 -mx-3 px-3' : ''
                      } ${isPreviewed ? 'bg-paper-alt/70 -mx-3 px-3' : ''}`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3.5">
                          <span className="font-mono text-xs text-ink-muted shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <h4
                            className={`font-serif text-xl sm:text-2xl leading-snug transition-colors ${
                              isPreviewed ? 'text-vermilion font-semibold' : 'text-ink font-medium'
                            }`}
                          >
                            {item.name}
                          </h4>
                        </div>

                        {hasPhoto && (
                          <span className="font-mono text-xs uppercase tracking-[0.14em] text-ochre shrink-0">
                            Aperçu
                          </span>
                        )}
                      </div>

                      <p className="text-ink-muted text-sm leading-relaxed mt-1.5 pl-8">
                        {item.detail}
                      </p>
                    </li>
                  );
                })}
              </ul>

              <p className="text-xs text-ink-muted italic mt-5">
                * Tous nos plats à la carte sont également disponibles à emporter sur commande téléphonique. Carte complète et suggestions du jour en salle.
              </p>
            </div>

            {/* Cadre photo éditorial sticky */}
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <figure>
                <div className="aspect-[4/5] w-full overflow-hidden bg-paper-alt">
                  <img
                    key={currentPreview.image}
                    src={currentPreview.image}
                    alt={currentPreview.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-opacity duration-500"
                  />
                </div>
                <figcaption className="mt-3.5 pt-3 border-t border-rule flex items-baseline justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion shrink-0">
                    En salle
                  </span>
                  <span className="text-sm font-serif italic text-ink text-right">
                    {currentPreview.title}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </Reveal>

        {/* ============================================================ */}
        {/* PARTIE III : FEUILLET DES FORMULES & MENUS                   */}
        {/* ============================================================ */}
        <Reveal>
          <div className="border border-ink/25 p-1.5 sm:p-2 bg-paper-alt/60">
            <div className="border border-rule p-6 sm:p-10 lg:p-14 bg-paper-alt/50">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-8 border-b border-ink/20 mb-10">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs uppercase tracking-[0.22em] text-vermilion mb-3">
                    Feuillet des Formules · Midi &amp; Soir
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-ink font-medium leading-tight">
                    Nos Menus &amp; Formules
                  </h3>
                </div>
                <div className="lg:col-span-5 lg:text-right">
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion font-medium">
                    Exclusivement servis sur place
                  </p>
                  <p className="text-xs text-ink-muted mt-1">
                    Pour préserver la fraîcheur, les arômes et le croustillant de chaque service.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                {formulas.map((form) => (
                  <article
                    key={form.name}
                    className="flex flex-col justify-between pt-6 border-t border-rule"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4 mb-2">
                        <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted">
                          Formule {form.num}
                        </span>
                        {form.isSignature && (
                          <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion font-medium">
                            Sélection de la Maison
                          </span>
                        )}
                      </div>

                      <h4 className="font-serif text-2xl sm:text-3xl text-ink font-semibold mb-1">
                        {form.name}
                      </h4>
                      <p className="text-xs text-ink-muted italic mb-4">
                        {form.timing} — {form.choice}
                      </p>

                      <dl className="space-y-3 my-5">
                        {form.sections.map((sec) => (
                          <div key={sec.label} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-3">
                            <dt className="sm:col-span-3 font-mono text-xs uppercase tracking-[0.12em] text-ochre pt-0.5">
                              {sec.label}
                            </dt>
                            <dd className="sm:col-span-9 text-sm text-ink-soft leading-relaxed">
                              {sec.items}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>

                    <p className="text-xs text-ink-muted italic pt-4 border-t border-rule/80">
                      {form.note}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-ink/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-sm text-ink-soft">
                  Pour les dîners et les grandes tablées, réservez votre table en ligne ou par téléphone.
                </p>
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-vermilion hover:bg-vermilion-dark text-paper transition-colors text-xs uppercase tracking-[0.18em] font-medium shrink-0"
                >
                  <Calendar size={14} aria-hidden="true" />
                  <span>Réserver une table</span>
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Menu;
