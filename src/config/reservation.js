// Pour activer la réservation en ligne directement :
// 1. Définissez la variable d'environnement VITE_RESERVATION_ENDPOINT (ex. dans .env ou GitHub Actions), OU
// 2. Collez directement l'URL de votre Web App Google Apps Script ci-dessous :
//    ex. 'https://script.google.com/macros/s/VOTRE_ID/exec'
export const RESERVATION_ENDPOINT = (import.meta.env?.VITE_RESERVATION_ENDPOINT || '').trim();

export const RESTAURANT_PHONE_DISPLAY = '01 43 29 07 14';
export const RESTAURANT_PHONE_HREF = 'tel:0143290714';
export const MAX_ONLINE_GUESTS = 8;
export const MIN_LEAD_MINUTES = 45;
