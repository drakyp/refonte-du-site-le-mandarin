/**
 * Le Mandarin Saint-Germain — Gestionnaire de réservations (Google Apps Script)
 * Option A : Google Sheets + Google Calendar + validation en 1 clic par email.
 *
 * Installation : voir docs/RESERVATIONS_SETUP.md
 */

const CONFIG = {
  RESTAURANT_EMAIL: 'REMPLACER_PAR_EMAIL_RESTAURANT@gmail.com',
  RESTAURANT_NAME: 'Le Mandarin Saint-Germain',
  RESTAURANT_ADDRESS: '5 Rue de Montfaucon, 75006 Paris (M° Mabillon)',
  RESTAURANT_PHONE: '01 43 29 07 14',
  CALENDAR_ID: 'primary',
  TIMEZONE: 'Europe/Paris',
  DEFAULT_DURATION_MINUTES: 120,
  SHEET_RESERVATIONS: 'Réservations',
  SHEET_CLOSURES: 'Fermetures',
};

const VALID_SLOTS = {
  dejeuner: ['12:00', '12:30', '13:00', '13:30', '14:00'],
  diner: ['18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'],
};

const COLUMNS = {
  ID: 1,
  CREATED_AT: 2,
  STATUS: 3,
  DATE: 4,
  SERVICE: 5,
  TIME: 6,
  GUESTS: 7,
  SEATING: 8,
  NAME: 9,
  PHONE: 10,
  EMAIL: 11,
  NOTES: 12,
  ACTION_AT: 13,
  REASON: 14,
  CALENDAR_EVENT_ID: 15,
  ADMIN_TOKEN: 16,
  CANCEL_TOKEN: 17,
};

/**
 * À exécuter une première fois depuis l'éditeur Apps Script
 * pour créer et mettre en forme les onglets "Réservations" et "Fermetures".
 */
function setupSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let resSheet = ss.getSheetByName(CONFIG.SHEET_RESERVATIONS);
  if (!resSheet) {
    resSheet = ss.insertSheet(CONFIG.SHEET_RESERVATIONS);
  }

  const resHeaders = [
    'ID',
    'Créée le',
    'Statut',
    'Date',
    'Service',
    'Heure',
    'Couverts',
    'Emplacement',
    'Nom',
    'Téléphone',
    'Email',
    'Notes',
    'Action le',
    'Motif',
    'CalendarEventId',
    'AdminToken',
    'CancelToken',
  ];

  if (resSheet.getLastRow() === 0) {
    resSheet.getRange(1, 1, 1, resHeaders.length).setValues([resHeaders]);
  }
  const headerRange = resSheet.getRange(1, 1, 1, resHeaders.length);
  headerRange
    .setFontWeight('bold')
    .setBackground('#1A1714')
    .setFontColor('#F6F2E9');
  resSheet.setFrozenRows(1);

  const widths = [110, 150, 120, 110, 100, 80, 85, 130, 180, 130, 220, 220, 150, 200, 180, 160, 160];
  widths.forEach((w, idx) => resSheet.setColumnWidth(idx + 1, w));

  // Force texte brut sur Date, Heure et Téléphone pour éviter les conversions automatiques Sheets
  resSheet.getRange('D:D').setNumberFormat('@');
  resSheet.getRange('F:F').setNumberFormat('@');
  resSheet.getRange('J:J').setNumberFormat('@');

  let closureSheet = ss.getSheetByName(CONFIG.SHEET_CLOSURES);
  if (!closureSheet) {
    closureSheet = ss.insertSheet(CONFIG.SHEET_CLOSURES);
  }
  const closureHeaders = [
    'Date (YYYY-MM-DD)',
    'Service (journee / dejeuner / diner)',
    'Motif',
  ];
  if (closureSheet.getLastRow() === 0) {
    closureSheet.getRange(1, 1, 1, closureHeaders.length).setValues([closureHeaders]);
    closureSheet.getRange(2, 1, 1, closureHeaders.length).setValues([
      ['EXEMPLE: 2026-12-25', 'journee', 'Exemple à adapter — Fermeture exceptionnelle'],
    ]);
  }
  closureSheet
    .getRange(1, 1, 1, closureHeaders.length)
    .setFontWeight('bold')
    .setBackground('#9E1B1B')
    .setFontColor('#F6F2E9');
  closureSheet.setFrozenRows(1);
  closureSheet.setColumnWidth(1, 180);
  closureSheet.setColumnWidth(2, 240);
  closureSheet.setColumnWidth(3, 320);
  closureSheet.getRange('A:A').setNumberFormat('@');
}

function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss.getSheetByName(CONFIG.SHEET_RESERVATIONS) || !ss.getSheetByName(CONFIG.SHEET_CLOSURES)) {
    setupSheet();
  }
  return {
    resSheet: ss.getSheetByName(CONFIG.SHEET_RESERVATIONS),
    closureSheet: ss.getSheetByName(CONFIG.SHEET_CLOSURES),
  };
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function escapeHtml(value) {
  return String(value === null || value === undefined ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getParisTodayStr_() {
  return Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'yyyy-MM-dd');
}

function isMondayDateStr_(dateStr) {
  const parts = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return dt.getUTCDay() === 1;
}

function formatFrenchDate_(dateStr) {
  const parts = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  const formatted = dt.toLocaleDateString('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function formatServiceLabel_(service) {
  return service === 'dejeuner' ? 'Déjeuner' : 'Dîner';
}

function formatSeatingLabel_(seating) {
  if (seating === 'salle') return 'En salle';
  if (seating === 'terrasse') return 'Terrasse (selon météo)';
  return 'Indifférent';
}

function normalizeCellDate_(val) {
  if (!val) return '';
  if (Object.prototype.toString.call(val) === '[object Date]') {
    return Utilities.formatDate(val, CONFIG.TIMEZONE, 'yyyy-MM-dd');
  }
  return String(val).trim();
}

function getClosedSlots_(closureSheet) {
  const todayStr = getParisTodayStr_();
  const lastRow = closureSheet.getLastRow();
  if (lastRow < 2) return [];

  const values = closureSheet.getRange(2, 1, lastRow - 1, 3).getValues();
  const closedSlots = [];

  values.forEach((row) => {
    const dateStr = normalizeCellDate_(row[0]);
    const service = String(row[1] || 'journee').trim().toLowerCase();
    const reason = String(row[2] || '').trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return;
    if (dateStr < todayStr) return;
    if (!['journee', 'dejeuner', 'diner'].includes(service)) return;
    closedSlots.push({ date: dateStr, service: service, reason: reason });
  });

  return closedSlots;
}

function generateShortId_() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let suffix = '';
  for (let i = 0; i < 6; i += 1) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return 'LM-' + suffix;
}

/**
 * Réception d'une nouvelle demande depuis le site web (POST text/plain JSON).
 */
function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, message: 'Requête vide.' });
    }

    const payload = JSON.parse(e.postData.contents);

    // Honeypot anti-spam : réponse neutre sans enregistrement
    if (payload.website && String(payload.website).trim() !== '') {
      return jsonResponse_({ ok: true, id: 'OK', status: 'pending' });
    }

    const dateStr = String(payload.date || '').trim();
    const service = String(payload.service || '').trim().toLowerCase();
    const time = String(payload.time || '').trim();
    const guests = parseInt(payload.guests, 10);
    const seating = String(payload.seating || 'indifferent').trim().toLowerCase();
    const name = String(payload.name || '').trim();
    const phone = String(payload.phone || '').trim();
    const email = String(payload.email || '').trim().toLowerCase();
    const notes = String(payload.notes || '').trim();

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return jsonResponse_({ ok: false, message: 'Format de date invalide.' });
    }
    const todayStr = getParisTodayStr_();
    if (dateStr < todayStr) {
      return jsonResponse_({ ok: false, message: 'La date choisie est déjà passée.' });
    }
    if (isMondayDateStr_(dateStr)) {
      return jsonResponse_({ ok: false, message: 'Le restaurant est fermé le lundi.' });
    }
    if (!VALID_SLOTS[service] || !VALID_SLOTS[service].includes(time)) {
      return jsonResponse_({ ok: false, message: 'Horaire ou service invalide.' });
    }
    if (Number.isNaN(guests) || guests < 1 || guests > 8) {
      return jsonResponse_({
        ok: false,
        message: 'Pour 9 convives ou plus, merci d’appeler directement le ' + CONFIG.RESTAURANT_PHONE + '.',
      });
    }
    if (name.length < 2 || name.length > 120) {
      return jsonResponse_({ ok: false, message: 'Merci d’indiquer votre prénom et votre nom.' });
    }
    if (phone.replace(/\D/g, '').length < 8 || phone.length > 40) {
      return jsonResponse_({ ok: false, message: 'Numéro de téléphone invalide.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return jsonResponse_({ ok: false, message: 'Adresse email invalide.' });
    }

    // Limitation anti-spam : 3 demandes max / 15 min par email
    const cache = CacheService.getScriptCache();
    const rateKey = 'res_rate_' + email;
    const currentCount = parseInt(cache.get(rateKey) || '0', 10);
    if (currentCount >= 3) {
      return jsonResponse_({
        ok: false,
        message: 'Plusieurs demandes ont déjà été envoyées récemment avec cet email. Merci d’appeler le ' + CONFIG.RESTAURANT_PHONE + '.',
      });
    }

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);

    let reservation;
    try {
      const { resSheet, closureSheet } = ensureSheets_();
      const closedSlots = getClosedSlots_(closureSheet);
      const isClosed = closedSlots.some(
        (c) => c.date === dateStr && (c.service === 'journee' || c.service === service)
      );
      if (isClosed) {
        return jsonResponse_({
          ok: false,
          code: 'CLOSED',
          message: 'Ce service est complet ou fermé exceptionnellement. Merci de choisir un autre créneau ou d’appeler le ' + CONFIG.RESTAURANT_PHONE + '.',
        });
      }

      const id = generateShortId_();
      const adminToken = Utilities.getUuid();
      const cancelToken = Utilities.getUuid();
      const createdAt = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'dd/MM/yyyy HH:mm');

      const rowValues = [
        id,
        createdAt,
        'EN ATTENTE',
        dateStr,
        service,
        time,
        guests,
        formatSeatingLabel_(seating),
        name,
        phone,
        email,
        notes,
        '',
        '',
        '',
        adminToken,
        cancelToken,
      ];

      resSheet.appendRow(rowValues);
      cache.put(rateKey, String(currentCount + 1), 900);

      reservation = {
        id: id,
        date: dateStr,
        service: service,
        time: time,
        guests: guests,
        seating: formatSeatingLabel_(seating),
        name: name,
        phone: phone,
        email: email,
        notes: notes,
        adminToken: adminToken,
        cancelToken: cancelToken,
      };
    } finally {
      lock.releaseLock();
    }

    sendRestaurantNotificationEmail_(reservation);
    sendGuestPendingEmail_(reservation);

    return jsonResponse_({
      ok: true,
      id: reservation.id,
      status: 'pending',
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      message: 'Erreur technique lors de l’enregistrement. Merci d’appeler le ' + CONFIG.RESTAURANT_PHONE + '.',
    });
  }
}

/**
 * Points d'entrée GET :
 * - ?action=availability -> liste JSON des fermetures à venir
 * - ?action=confirm|refuse|cancel&id=...&token=... -> page HTML de validation sûre (sans mutation en GET)
 */
function doGet(e) {
  const params = (e && e.parameter) || {};
  const action = String(params.action || '').trim().toLowerCase();

  if (!action || action === 'availability') {
    const { closureSheet } = ensureSheets_();
    return jsonResponse_({
      ok: true,
      closedSlots: getClosedSlots_(closureSheet),
    });
  }

  if (!['confirm', 'refuse', 'cancel'].includes(action)) {
    return renderHtmlScreen_('Lien non reconnu', '<p>Ce lien de réservation n’est pas valide.</p>');
  }

  const id = String(params.id || '').trim();
  const token = String(params.token || '').trim();
  if (!id || !token) {
    return renderHtmlScreen_('Lien incomplet', '<p>Les informations de réservation sont manquantes.</p>');
  }

  const { resSheet } = ensureSheets_();
  const found = findReservationById_(resSheet, id);
  if (!found) {
    return renderHtmlScreen_('Demande introuvable', '<p>Aucune réservation trouvée pour la référence <strong>' + escapeHtml(id) + '</strong>.</p>');
  }

  const record = found.record;
  const expectedToken = action === 'cancel' ? record.cancelToken : record.adminToken;
  if (!expectedToken || token !== expectedToken) {
    return renderHtmlScreen_('Accès refusé', '<p>Le jeton de sécurité de ce lien est invalide.</p>');
  }

  return renderDecisionPage_(record, action, token);
}

/**
 * Exécutée côté serveur après clic explicite sur le bouton de la page HTML (protège contre les scanners d'emails).
 */
function processDecision(id, token, action, reason) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const cleanAction = String(action || '').trim().toLowerCase();
    const cleanReason = String(reason || '').trim();
    if (!['confirm', 'refuse', 'cancel'].includes(cleanAction)) {
      return { ok: false, message: 'Action invalide.' };
    }

    const { resSheet } = ensureSheets_();
    const found = findReservationById_(resSheet, String(id || '').trim());
    if (!found) {
      return { ok: false, message: 'Réservation introuvable.' };
    }

    const rowIdx = found.rowIndex;
    const record = found.record;
    const expectedToken = cleanAction === 'cancel' ? record.cancelToken : record.adminToken;
    if (!expectedToken || token !== expectedToken) {
      return { ok: false, message: 'Jeton de sécurité invalide.' };
    }

    if (cleanAction === 'confirm') {
      if (record.status === 'CONFIRMÉE') {
        return { ok: true, alreadyDone: true, message: 'Cette réservation était déjà confirmée.' };
      }
      if (record.status === 'ANNULÉE') {
        return { ok: false, message: 'Le client a déjà annulé cette réservation.' };
      }

      const eventId = createCalendarEvent_(record);
      const nowLabel = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'dd/MM/yyyy HH:mm');
      resSheet.getRange(rowIdx, COLUMNS.STATUS).setValue('CONFIRMÉE');
      resSheet.getRange(rowIdx, COLUMNS.ACTION_AT).setValue(nowLabel);
      if (eventId) {
        resSheet.getRange(rowIdx, COLUMNS.CALENDAR_EVENT_ID).setValue(eventId);
      }

      sendGuestConfirmedEmail_(record);
      return {
        ok: true,
        message: 'Table confirmée pour ' + record.name + ' (' + record.guests + ' pers.). L’email de confirmation et l’événement Agenda ont été créés.',
      };
    }

    if (cleanAction === 'refuse') {
      if (record.status === 'REFUSÉE') {
        return { ok: true, alreadyDone: true, message: 'Cette demande avait déjà été refusée.' };
      }
      if (record.status === 'ANNULÉE') {
        return { ok: false, message: 'Le client a déjà annulé cette réservation.' };
      }

      if (record.calendarEventId) {
        deleteCalendarEvent_(record.calendarEventId);
        resSheet.getRange(rowIdx, COLUMNS.CALENDAR_EVENT_ID).setValue('');
      }

      const nowLabel = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'dd/MM/yyyy HH:mm');
      resSheet.getRange(rowIdx, COLUMNS.STATUS).setValue('REFUSÉE');
      resSheet.getRange(rowIdx, COLUMNS.ACTION_AT).setValue(nowLabel);
      if (cleanReason) {
        resSheet.getRange(rowIdx, COLUMNS.REASON).setValue(cleanReason);
      }

      sendGuestRefusedEmail_(record, cleanReason);
      return {
        ok: true,
        message: 'La demande de ' + record.name + ' a été marquée comme refusée et le client vient d’en être informé.',
      };
    }

    // cleanAction === 'cancel'
    if (record.status === 'ANNULÉE') {
      return { ok: true, alreadyDone: true, message: 'Cette réservation est déjà annulée.' };
    }

    if (record.calendarEventId) {
      deleteCalendarEvent_(record.calendarEventId);
      resSheet.getRange(rowIdx, COLUMNS.CALENDAR_EVENT_ID).setValue('');
    }

    const nowLabel = Utilities.formatDate(new Date(), CONFIG.TIMEZONE, 'dd/MM/yyyy HH:mm');
    resSheet.getRange(rowIdx, COLUMNS.STATUS).setValue('ANNULÉE');
    resSheet.getRange(rowIdx, COLUMNS.ACTION_AT).setValue(nowLabel);
    resSheet.getRange(rowIdx, COLUMNS.REASON).setValue('Annulée par le client');

    sendRestaurantCancelledEmail_(record);
    return {
      ok: true,
      message: 'Votre réservation est bien annulée. La table a été libérée auprès du restaurant.',
    };
  } finally {
    lock.releaseLock();
  }
}

function findReservationById_(resSheet, id) {
  const lastRow = resSheet.getLastRow();
  if (lastRow < 2) return null;

  const data = resSheet.getRange(2, 1, lastRow - 1, COLUMNS.CANCEL_TOKEN).getValues();
  for (let i = 0; i < data.length; i += 1) {
    const row = data[i];
    if (String(row[COLUMNS.ID - 1] || '').trim() === id) {
      return {
        rowIndex: i + 2,
        record: {
          id: id,
          createdAt: String(row[COLUMNS.CREATED_AT - 1] || ''),
          status: String(row[COLUMNS.STATUS - 1] || ''),
          date: normalizeCellDate_(row[COLUMNS.DATE - 1]),
          service: String(row[COLUMNS.SERVICE - 1] || ''),
          time: String(row[COLUMNS.TIME - 1] || ''),
          guests: Number(row[COLUMNS.GUESTS - 1] || 0),
          seating: String(row[COLUMNS.SEATING - 1] || ''),
          name: String(row[COLUMNS.NAME - 1] || ''),
          phone: String(row[COLUMNS.PHONE - 1] || ''),
          email: String(row[COLUMNS.EMAIL - 1] || ''),
          notes: String(row[COLUMNS.NOTES - 1] || ''),
          calendarEventId: String(row[COLUMNS.CALENDAR_EVENT_ID - 1] || ''),
          adminToken: String(row[COLUMNS.ADMIN_TOKEN - 1] || ''),
          cancelToken: String(row[COLUMNS.CANCEL_TOKEN - 1] || ''),
        },
      };
    }
  }
  return null;
}

function createCalendarEvent_(record) {
  try {
    const calendar = CONFIG.CALENDAR_ID === 'primary'
      ? CalendarApp.getDefaultCalendar()
      : CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
    if (!calendar) return '';

    const startParis = Utilities.parseDate(
      record.date + ' ' + record.time,
      CONFIG.TIMEZONE,
      'yyyy-MM-dd HH:mm'
    );
    const endParis = new Date(startParis.getTime() + CONFIG.DEFAULT_DURATION_MINUTES * 60 * 1000);

    const title = '[Le Mandarin] ' + record.guests + ' pers. — ' + record.name;
    const descLines = [
      'Référence : ' + record.id,
      'Service : ' + formatServiceLabel_(record.service),
      'Téléphone : ' + record.phone,
      'Email : ' + record.email,
      'Emplacement : ' + record.seating,
    ];
    if (record.notes) {
      descLines.push('Notes : ' + record.notes);
    }

    const event = calendar.createEvent(title, startParis, endParis, {
      location: CONFIG.RESTAURANT_ADDRESS,
      description: descLines.join('\n'),
    });
    return event.getId();
  } catch (err) {
    return '';
  }
}

function deleteCalendarEvent_(eventId) {
  try {
    if (!eventId) return;
    const calendar = CONFIG.CALENDAR_ID === 'primary'
      ? CalendarApp.getDefaultCalendar()
      : CalendarApp.getCalendarById(CONFIG.CALENDAR_ID);
    if (!calendar) return;
    const event = calendar.getEventById(eventId);
    if (event) event.deleteEvent();
  } catch (err) {
    // Ignore si l'événement a déjà été supprimé manuellement
  }
}

function emailLayout_(title, bodyHtml) {
  return (
    '<div style="background:#F6F2E9;padding:28px 16px;font-family:Georgia,serif;color:#1A1714;">' +
    '<div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #D6CCBC;padding:28px 28px;">' +
    '<p style="margin:0 0 6px;font-family:monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#9E1B1B;">' +
    escapeHtml(CONFIG.RESTAURANT_NAME) + ' · Depuis 1981</p>' +
    '<h1 style="margin:0 0 20px;font-size:26px;font-weight:500;color:#1A1714;">' + escapeHtml(title) + '</h1>' +
    '<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.6;color:#3F3932;">' +
    bodyHtml +
    '</div>' +
    '<hr style="border:none;border-top:1px solid #D6CCBC;margin:24px 0 14px;" />' +
    '<p style="margin:0;font-family:monospace;font-size:11px;color:#635B52;">' +
    escapeHtml(CONFIG.RESTAURANT_ADDRESS) + ' · Tél. ' + escapeHtml(CONFIG.RESTAURANT_PHONE) +
    '</p>' +
    '</div></div>'
  );
}

function reservationDetailsTable_(record) {
  const rows = [
    ['Référence', record.id],
    ['Date', formatFrenchDate_(record.date)],
    ['Service & Heure', formatServiceLabel_(record.service) + ' à ' + record.time],
    ['Couverts', record.guests + (record.guests === 1 ? ' personne' : ' personnes')],
    ['Emplacement', record.seating],
    ['Client', record.name],
    ['Téléphone', record.phone],
    ['Email', record.email],
  ];
  if (record.notes) {
    rows.push(['Précision', record.notes]);
  }

  return (
    '<table style="width:100%;border-collapse:collapse;margin:16px 0;border-top:1px solid #D6CCBC;">' +
    rows
      .map(
        (r) =>
          '<tr>' +
          '<td style="padding:8px 8px 8px 0;border-bottom:1px solid #D6CCBC;font-family:monospace;font-size:11px;text-transform:uppercase;color:#635B52;width:36%;">' +
          escapeHtml(r[0]) +
          '</td>' +
          '<td style="padding:8px 0;border-bottom:1px solid #D6CCBC;color:#1A1714;font-weight:500;">' +
          escapeHtml(r[1]) +
          '</td>' +
          '</tr>'
      )
      .join('') +
    '</table>'
  );
}

function sendRestaurantNotificationEmail_(record) {
  const baseUrl = ScriptApp.getService().getUrl();
  const confirmUrl = baseUrl + '?action=confirm&id=' + encodeURIComponent(record.id) + '&token=' + encodeURIComponent(record.adminToken);
  const refuseUrl = baseUrl + '?action=refuse&id=' + encodeURIComponent(record.id) + '&token=' + encodeURIComponent(record.adminToken);

  const body =
    '<p>Une nouvelle demande de réservation vient d’être enregistrée depuis le site :</p>' +
    reservationDetailsTable_(record) +
    '<div style="margin:24px 0 8px;">' +
    '<a href="' + escapeHtml(confirmUrl) + '" style="display:inline-block;background:#9E1B1B;color:#F6F2E9;text-decoration:none;padding:13px 22px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;margin:0 10px 10px 0;">✓ Confirmer cette table</a>' +
    '<a href="' + escapeHtml(refuseUrl) + '" style="display:inline-block;background:#F6F2E9;color:#1A1714;border:1px solid #1A1714;text-decoration:none;padding:12px 20px;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:bold;margin:0 0 10px 0;">✕ Refuser (complet)</a>' +
    '</div>' +
    '<p style="font-size:12px;color:#635B52;">Un clic ouvre la page de validation sécurisée et prévient automatiquement le client par email.</p>';

  MailApp.sendEmail({
    to: CONFIG.RESTAURANT_EMAIL,
    replyTo: record.email,
    subject: '[Résa ' + record.id + '] ' + record.guests + ' pers. · ' + record.date + ' à ' + record.time + ' — ' + record.name,
    htmlBody: emailLayout_('Nouvelle demande de table', body),
  });
}

function sendGuestPendingEmail_(record) {
  const body =
    '<p>Bonjour ' + escapeHtml(record.name) + ',</p>' +
    '<p>Nous avons bien reçu votre demande de table pour le <strong>' + escapeHtml(formatFrenchDate_(record.date)) + ' à ' + escapeHtml(record.time) + '</strong> (' + escapeHtml(record.guests) + ' pers.).</p>' +
    '<p>La famille Lam va la vérifier et vous recevrez un second email dès qu’elle sera confirmée.</p>' +
    reservationDetailsTable_(record) +
    '<p style="font-size:12px;color:#635B52;">Pour toute demande urgente (table dans l’heure), appelez-nous directement au ' + escapeHtml(CONFIG.RESTAURANT_PHONE) + '.</p>';

  MailApp.sendEmail({
    to: record.email,
    replyTo: CONFIG.RESTAURANT_EMAIL,
    subject: 'Demande reçue — ' + CONFIG.RESTAURANT_NAME + ' (' + record.id + ')',
    htmlBody: emailLayout_('Demande bien reçue', body),
  });
}

function sendGuestConfirmedEmail_(record) {
  const baseUrl = ScriptApp.getService().getUrl();
  const cancelUrl = baseUrl + '?action=cancel&id=' + encodeURIComponent(record.id) + '&token=' + encodeURIComponent(record.cancelToken);

  const body =
    '<p>Bonjour ' + escapeHtml(record.name) + ',</p>' +
    '<p>Nous avons le plaisir de vous confirmer votre table au <strong>' + escapeHtml(CONFIG.RESTAURANT_NAME) + '</strong>.</p>' +
    reservationDetailsTable_(record) +
    '<p>En cas d’imprévu ou de changement de dernière minute, vous pouvez libérer votre table en un clic :</p>' +
    '<p style="margin:18px 0;">' +
    '<a href="' + escapeHtml(cancelUrl) + '" style="display:inline-block;border:1px solid #9E1B1B;color:#9E1B1B;text-decoration:none;padding:10px 18px;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;">Annuler ma réservation</a>' +
    '</p>' +
    '<p>À très bientôt rue de Montfaucon.</p>';

  MailApp.sendEmail({
    to: record.email,
    replyTo: CONFIG.RESTAURANT_EMAIL,
    subject: 'Table confirmée — ' + CONFIG.RESTAURANT_NAME + ' · ' + record.date + ' à ' + record.time,
    htmlBody: emailLayout_('Votre table est confirmée', body),
  });
}

function sendGuestRefusedEmail_(record, reason) {
  const reasonBlock = reason
    ? '<p style="background:#EDE6D8;padding:12px 14px;border:1px solid #D6CCBC;"><strong>Message de la maison :</strong> ' + escapeHtml(reason) + '</p>'
    : '';

  const body =
    '<p>Bonjour ' + escapeHtml(record.name) + ',</p>' +
    '<p>Nous sommes désolés de ne pouvoir honorer votre demande pour le <strong>' + escapeHtml(formatFrenchDate_(record.date)) + ' à ' + escapeHtml(record.time) + '</strong>, le service étant complet sur ce créneau.</p>' +
    reasonBlock +
    '<p>N’hésitez pas à nous appeler au <strong>' + escapeHtml(CONFIG.RESTAURANT_PHONE) + '</strong> afin que nous regardions ensemble un autre horaire ou une autre date.</p>' +
    '<p>Bien cordialement,<br/>La famille Lam</p>';

  MailApp.sendEmail({
    to: record.email,
    replyTo: CONFIG.RESTAURANT_EMAIL,
    subject: 'À propos de votre demande — ' + CONFIG.RESTAURANT_NAME + ' (' + record.id + ')',
    htmlBody: emailLayout_('Créneau indisponible', body),
  });
}

function sendRestaurantCancelledEmail_(record) {
  const body =
    '<p>Le client <strong>' + escapeHtml(record.name) + '</strong> vient d’annuler sa réservation en ligne :</p>' +
    reservationDetailsTable_(record) +
    '<p>La table est à nouveau disponible (l’événement Agenda a été supprimé le cas échéant).</p>';

  MailApp.sendEmail({
    to: CONFIG.RESTAURANT_EMAIL,
    subject: '[Annulation ' + record.id + '] ' + record.date + ' à ' + record.time + ' — ' + record.name,
    htmlBody: emailLayout_('Réservation annulée par le client', body),
  });
}

function renderHtmlScreen_(title, innerHtml) {
  const html =
    '<!doctype html><html lang="fr"><head><meta charset="utf-8"/>' +
    '<meta name="viewport" content="width=device-width,initial-scale=1"/>' +
    '<title>' + escapeHtml(title) + '</title>' +
    '<style>body{margin:0;padding:24px 16px;background:#F6F2E9;color:#1A1714;font-family:Georgia,serif;}' +
    '.card{max-width:520px;margin:24px auto;background:#fff;border:1px solid #D6CCBC;padding:28px;}' +
    '.eyebrow{font-family:monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#9E1B1B;margin:0 0 8px;}' +
    'h1{margin:0 0 16px;font-size:28px;font-weight:500;}' +
    '.body{font-family:system-ui,-apple-system,sans-serif;font-size:15px;line-height:1.6;color:#3F3932;}</style>' +
    '</head><body><div class="card"><p class="eyebrow">Le Mandarin Saint-Germain</p>' +
    '<h1>' + escapeHtml(title) + '</h1><div class="body">' + innerHtml + '</div></div></body></html>';

  return HtmlService.createHtmlOutput(html)
    .setTitle(title + ' — ' + CONFIG.RESTAURANT_NAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function renderDecisionPage_(record, action, token) {
  const actionMeta = {
    confirm: {
      heading: 'Confirmer cette table ?',
      btnLabel: '✓ Confirmer la réservation',
      btnBg: '#9E1B1B',
      showReason: false,
    },
    refuse: {
      heading: 'Refuser cette demande ?',
      btnLabel: '✕ Confirmer le refus',
      btnBg: '#1A1714',
      showReason: true,
    },
    cancel: {
      heading: 'Annuler votre réservation ?',
      btnLabel: 'Confirmer l’annulation',
      btnBg: '#9E1B1B',
      showReason: false,
    },
  }[action];

  const alreadyFinal =
    (action === 'confirm' && record.status === 'CONFIRMÉE') ||
    (action === 'refuse' && record.status === 'REFUSÉE') ||
    (action === 'cancel' && record.status === 'ANNULÉE');

  const detailsRows =
    '<tr><th>Référence</th><td>' + escapeHtml(record.id) + '</td></tr>' +
    '<tr><th>Statut actuel</th><td><strong>' + escapeHtml(record.status) + '</strong></td></tr>' +
    '<tr><th>Date</th><td>' + escapeHtml(formatFrenchDate_(record.date)) + '</td></tr>' +
    '<tr><th>Service</th><td>' + escapeHtml(formatServiceLabel_(record.service)) + ' à ' + escapeHtml(record.time) + '</td></tr>' +
    '<tr><th>Couverts</th><td>' + escapeHtml(record.guests) + ' pers.</td></tr>' +
    '<tr><th>Client</th><td>' + escapeHtml(record.name) + ' · ' + escapeHtml(record.phone) + '</td></tr>' +
    (record.notes ? '<tr><th>Notes</th><td>' + escapeHtml(record.notes) + '</td></tr>' : '');

  const controlsHtml = alreadyFinal
    ? '<p class="status-note">Cette action a déjà été enregistrée (' + escapeHtml(record.status) + ').</p>'
    : (actionMeta.showReason
        ? '<label class="label" for="reason">Message optionnel pour le client</label>' +
          '<input id="reason" type="text" placeholder="Ex. Service complet ce soir, nous avons de la place demain à 19h30" />'
        : '') +
      '<button id="actionBtn" type="button" onclick="submitDecision()">' + escapeHtml(actionMeta.btnLabel) + '</button>' +
      '<div id="result"></div>';

  const html =
    '<!doctype html><html lang="fr"><head><meta charset="utf-8"/>' +
    '<title>' + escapeHtml(actionMeta.heading) + ' — ' + escapeHtml(CONFIG.RESTAURANT_NAME) + '</title>' +
    '<style>' +
    'body{margin:0;padding:24px 16px;background:#F6F2E9;color:#1A1714;font-family:Georgia,serif;}' +
    '.card{max-width:520px;margin:16px auto;background:#FFFFFF;border:1px solid #D6CCBC;padding:26px;}' +
    '.eyebrow{font-family:monospace;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#9E1B1B;margin:0 0 8px;}' +
    'h1{margin:0 0 18px;font-size:28px;font-weight:500;}' +
    'table{width:100%;border-collapse:collapse;font-family:system-ui,-apple-system,sans-serif;font-size:14px;border-top:1px solid #D6CCBC;margin-bottom:20px;}' +
    'th,td{padding:8px 6px 8px 0;border-bottom:1px solid #D6CCBC;text-align:left;vertical-align:top;}' +
    'th{font-family:monospace;font-size:11px;text-transform:uppercase;color:#635B52;width:36%;font-weight:500;}' +
    '.label{display:block;font-family:monospace;font-size:11px;text-transform:uppercase;color:#635B52;margin-bottom:6px;}' +
    'input{width:100%;box-sizing:border-box;padding:10px 12px;border:1px solid #D6CCBC;background:#F6F2E9;font-size:14px;margin-bottom:16px;}' +
    'button{width:100%;padding:14px 18px;border:none;background:' + actionMeta.btnBg + ';color:#F6F2E9;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;font-weight:600;cursor:pointer;}' +
    'button:disabled{opacity:.55;cursor:wait;}' +
    '.status-note{font-family:system-ui,-apple-system,sans-serif;background:#EDE6D8;border:1px solid #D6CCBC;padding:14px;font-size:14px;}' +
    '#result{margin-top:16px;font-family:system-ui,-apple-system,sans-serif;font-size:14px;line-height:1.5;}' +
    '</style></head><body>' +
    '<div class="card">' +
    '<p class="eyebrow">Le Mandarin Saint-Germain · 1981</p>' +
    '<h1>' + escapeHtml(actionMeta.heading) + '</h1>' +
    '<table>' + detailsRows + '</table>' +
    controlsHtml +
    '</div>' +
    '<script>' +
    'function showNote(box,txt){var p=document.createElement("p");p.className="status-note";p.textContent=txt;box.replaceChildren(p);}' +
    'function submitDecision(){' +
    'var btn=document.getElementById("actionBtn");' +
    'var resBox=document.getElementById("result");' +
    'var reasonEl=document.getElementById("reason");' +
    'var reason=reasonEl?reasonEl.value:"";' +
    'btn.disabled=true;btn.textContent="Traitement en cours...";' +
    'google.script.run.withSuccessHandler(function(res){' +
    'if(res&&res.ok){showNote(resBox,res.message);btn.style.display="none";}' +
    'else{showNote(resBox,(res&&res.message)||"Erreur.");btn.disabled=false;btn.textContent=' + JSON.stringify(actionMeta.btnLabel) + ';}' +
    '}).withFailureHandler(function(err){' +
    'showNote(resBox,"Erreur : "+(err&&err.message?err.message:"action impossible"));' +
    'btn.disabled=false;btn.textContent=' + JSON.stringify(actionMeta.btnLabel) + ';' +
    '}).processDecision(' + JSON.stringify(record.id) + ',' + JSON.stringify(token) + ',' + JSON.stringify(action) + ',reason);' +
    '}' +
    '</script></body></html>';

  return HtmlService.createHtmlOutput(html)
    .setTitle(actionMeta.heading + ' — ' + CONFIG.RESTAURANT_NAME)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
