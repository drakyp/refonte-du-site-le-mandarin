# Mise en place des réservations en ligne (Google Sheets + Apps Script)

Ce guide permet d'activer les réservations en ligne en **5 minutes**, gratuitement (**0 €/mois**, sans commission) et en restant 100 % propriétaire de vos données sur le compte Google du restaurant.

---

## Comment ça fonctionne au quotidien ?
1. Un client remplit le tiroir **Réserver une table** sur le site (1 à 8 personnes ; au-delà de 8, le site lui propose d'appeler directement le `01 43 29 07 14`).
2. La demande arrive immédiatement dans votre **Google Sheet** avec le statut `EN ATTENTE`, et vous recevez un email.
3. Depuis votre téléphone ou iPad, vous cliquez sur **✓ Confirmer cette table** (ou **✕ Refuser**) :
   - le Google Sheet passe automatiquement en `CONFIRMÉE`,
   - un événement est ajouté dans votre **Google Agenda**,
   - le client reçoit son email de confirmation avec un lien d'annulation en 1 clic (qui libère aussi l'événement Agenda si besoin).

---

## Étape 1 — Créer le tableau Google Sheets
1. Connectez-vous sur Google Drive avec le compte Google du restaurant.
2. Créez une nouvelle feuille Google Sheets nommée par exemple : **`Réservations — Le Mandarin Saint-Germain`**.

---

## Étape 2 — Coller et initialiser le script
1. Dans votre Google Sheet, cliquez en haut sur **Extensions → Apps Script**.
2. Supprimez tout le contenu de `Code.gs`, puis copiez-collez l'intégralité du fichier [`scripts/google-apps-script-reservations.gs`](../scripts/google-apps-script-reservations.gs).
3. Tout en haut du script, dans le bloc `CONFIG`, remplacez **`REMPLACER_PAR_EMAIL_RESTAURANT@gmail.com`** par l'adresse email réelle qui doit recevoir les demandes de réservation.
4. Cliquez sur l'icône **Enregistrer** (disquette).
5. Dans la barre du haut, sélectionnez la fonction **`setupSheet`** puis cliquez sur **Exécuter**.
   - Google demande d'autoriser le script (Sheets, Calendar, Gmail).
   - Cliquez sur **Paramètres avancés → Accéder à ... (non sécurisé) → Autoriser** *(c'est votre propre script privé, Google affiche cet avertissement tant qu'il n'est pas publié sur le Store public)*.
6. Revenez sur votre Google Sheet : les onglets **`Réservations`** et **`Fermetures`** sont créés automatiquement.

---

## Étape 3 — Déployer l'application web
1. Dans Apps Script, cliquez en haut à droite sur **Déployer → Nouveau déploiement**.
2. À gauche, cliquez sur l'engrenage (Type) → sélectionnez **Application Web**.
3. Réglez exactement :
   - **Description** : `Réservations Le Mandarin v1`
   - **Exécuter en tant que** : **Moi** *(votre compte Google)*
   - **Qui a accès** : **Tout le monde** *(nécessaire pour que les visiteurs du site puissent envoyer le formulaire sans avoir de compte Google)*
4. Cliquez sur **Déployer**, puis copiez l'**URL de l'application Web** (elle ressemble à `https://script.google.com/macros/s/AKfycb.../exec`).

> **Important :** Si vous modifiez plus tard `google-apps-script-reservations.gs`, pensez à refaire **Déployer → Gérer les déploiements → Modifier (crayon) → Nouvelle version → Déployer** pour que la mise à jour prenne effet sur la même URL.

---

## Étape 4 — Brancher l'URL sur le site
Vous avez deux possibilités (la première est la plus simple) :

### Méthode simple (directement dans le code)
1. Ouvrez [`src/config/reservation.js`](../src/config/reservation.js).
2. Remplacez la ligne `RESERVATION_ENDPOINT` par votre URL copiée à l'étape 3 :
   ```js
   export const RESERVATION_ENDPOINT = 'https://script.google.com/macros/s/VOTRE_ID/exec';
   ```
3. Committez et poussez sur `main` : GitHub Pages se met à jour automatiquement.

### Méthode par variable d'environnement
- En local : créez un fichier `.env` à partir de `.env.example` et renseignez `VITE_RESERVATION_ENDPOINT=...`.
- En CI (GitHub Actions) : ajoutez une variable `VITE_RESERVATION_ENDPOINT` dans **Settings → Secrets and variables → Actions → Variables** du dépôt GitHub et passez-la à l'étape `Build` de `.github/workflows/deploy.yml`.

---

## Étape 5 — Tester de bout en bout
1. Ouvrez le site, cliquez sur **Réserver une table**.
2. Envoyez une demande test avec votre propre adresse email.
3. Vérifiez que :
   - une ligne apparaît dans l'onglet **`Réservations`** (`EN ATTENTE`),
   - le restaurant reçoit l'email avec les boutons **✓ Confirmer cette table** / **✕ Refuser**,
   - le clic sur **✓ Confirmer** ouvre la page de validation puis crée bien l'événement Google Agenda et envoie l'email de confirmation au client.

---

## Gérer les congés ou un service complet
Pas besoin de toucher au code ! Ouvrez simplement l'onglet **`Fermetures`** dans votre Google Sheet et ajoutez une ligne :

| Date (YYYY-MM-DD) | Service (journee / dejeuner / diner) | Motif |
|---|---|---|
| `2026-12-25` | `journee` | Noël |
| `2026-12-31` | `diner` | Soirée complète |

Le formulaire du site bloque automatiquement ces dates/services dès qu'ils sont renseignés dans l'onglet `Fermetures`.
