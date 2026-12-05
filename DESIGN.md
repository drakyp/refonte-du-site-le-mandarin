# DESIGN.md — Le Mandarin Saint-Germain

## Direction artistique
**Institution Rive Gauche & Éditorial (1981)** — L'identité visuelle s'inspire d'une revue gastronomique et d'une carte imprimée parisienne de Saint-Germain-des-Prés, mariée à la sobriété du sceau familial chinois **林** (Famille Lam).

### Principes directeurs (anti-slop)
- **Zéro carte SaaS** : pas de boîtes blanches uniformes à ombre portée ni de grilles rigides répétitives. L'architecture repose sur des **filets typographiques fins**, des marges généreuses et des asymétries éditoriales.
- **Zéro tic IA** : pas de duo `Playfair Display + Inter`, pas de badges pilules glassmorphism, pas de `border-l-4` décoratif, pas d'icônes enfermées dans des tuiles carrées, pas d'animation `animate-bounce`, pas de jargon marketing visible ("Preuve Sociale").
- **Photographie portrait assumée** : toutes les photographies de la maison sont au format portrait (2:3 / 4:5) ; elles sont composées dans des cadres verticaux ou éditoriaux qui respectent leur cadrage naturel.
- **Hiérarchie et lisibilité** : aucun texte lisible sous `12px`, contrastes conformes WCAG AA sur fond papier ivoire (`#F6F2E9`) comme sur fond encre (`#141210`), animations en décélération exponentielle (`cubic-bezier(0.16, 1, 0.3, 1)`) respectant `prefers-reduced-motion`.

## Palette chromatique
| Token Tailwind | Hex | Rôle |
|---|---|---|
| `paper` | `#F6F2E9` | Fond principal (papier coton ivoire chaud) |
| `paper-alt` | `#EDE6D8` | Fond secondaire (encarts, alternance douce) |
| `paper-deep` | `#E3DAC8` | Fonds subtils d'éléments interactifs |
| `ink` | `#1A1714` | Encre principale (titres, texte fort) |
| `ink-soft` | `#3F3932` | Corps de texte courant |
| `ink-muted` | `#635B52` | Légendes, métadonnées (contraste > 5.8:1 sur `paper`) |
| `rule` | `#D6CCBC` | Filets d'imprimerie et séparateurs |
| `vermilion` | `#9E1B1B` | Rouge cinabre / sceau 林 / actions principales |
| `vermilion-dark` | `#7A1414` | Survol des actions principales |
| `ochre` | `#8C6828` | Laiton patiné (accents typographiques contrastés) |
| `lacquer` | `#141210` | Noir laque profond (Hero & Footer) |

## Typographie
- **Display & Titres (`font-serif`)** : `Cormorant Garamond` — serif littéraire fin et expressif, grand contraste de corps et italiques élégants.
- **Corps & Navigation (`font-sans`)** : `DM Sans` — lecture fluide, neutre et contemporaine.
- **Repères éditoriaux (`font-mono`)** : `IBM Plex Mono` — index (`01`, `FIG. 02`), millésime (`EST. 1981`), adresse (`5 RUE DE MONTFAUCON`), horaires.

## Architecture des sections
1. **Navigation (`Navbar.jsx`)** : barre fine et discrète, transparente sur le Hero puis papier ivoire bordé d'un filet bas au scroll, lien téléphonique direct.
2. **Hero (`Hero.jsx`)** : plein cadre asymétrique ancré en bas à gauche, titre monumental, sceau **林**, et cartouche bas éditorial intégrant le statut **Ouvert / Fermé** en temps réel (heure de Paris), l'adresse et les CTAs.
3. **Notre Histoire (`History.jsx`)** : récit éditorial en 2 colonnes asymétriques avec portrait du chef au wok plein cadre et signature familiale + cachet **林**.
4. **La Carte (`Menu.jsx`)** :
   - *Les Signatures* : 4 plats emblématiques en mise en page asymétrique numérotée.
   - *La Carte complète* : onglets soulignés façon menu imprimé + révélation photo éditoriale au survol (desktop) ou clic (mobile) pour chaque plat photographié.
   - *Formules & Menus* : feuillet encarté en colonnes typographiques avec filets fins, mention claire "Exclusivement sur place".
5. **Planche Contact / Atmosphère (`Gallery.jsx`)** : composition asymétrique façon revue photo (`Fig. 01` à `Fig. 08`) + visionneuse (lightbox) sobre au clavier et au clic.
6. **Livre d'Or (`Reviews.jsx`)** : citations éditoriales d'habitués et note Google intégrée sans cartes ni avatars génériques.
7. **Carnet Pratique (`Contact.jsx`)** : fusion de l'accès, des horaires en direct, de la carte Google Maps et des questions essentielles (accordéon sobre) en 2 colonnes équilibrées, avec double action réserver en ligne / appeler.
8. **Pied de page (`Footer.jsx`)** : colophon sombre encre/laque, sceau **林**, liens rapides et adresse.
9. **Tiroir de Réservation (`ReservationDrawer.jsx`)** : panneau latéral sur papier ivoire à filets fins (`1 à 8 couverts` en ligne, orientation téléphonique fluide pour `9+`, horaires dynamiques sur l'heure de Paris, branchement optionnel vers Google Apps Script avec repli téléphone + copie du récapitulatif).
