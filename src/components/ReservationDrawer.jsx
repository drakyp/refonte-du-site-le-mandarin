import React, { useState, useEffect, useMemo } from 'react';
import SealStamp from './SealStamp';
import { X, Phone, Calendar, Check, Copy } from './icons';
import {
  RESERVATION_ENDPOINT,
  RESTAURANT_PHONE_DISPLAY,
  RESTAURANT_PHONE_HREF,
  MAX_ONLINE_GUESTS,
} from '../config/reservation';
import {
  getParisNow,
  isMonday,
  formatFrenchDate,
  formatShortQuickDate,
  getAvailableSlots,
  getDefaultDateAndService,
  getQuickOpenDates,
  getMaxBookingDate,
} from '../utils/reservationSchedule';

const GUEST_OPTIONS = ['1', '2', '3', '4', '5', '6', '7', '8', '9+'];
const SEATING_OPTIONS = [
  { id: 'indifferent', label: 'Indifférent' },
  { id: 'salle', label: 'En salle' },
  { id: 'terrasse', label: 'Terrasse (selon météo)' },
];

function getSeatingLabel(id) {
  const found = SEATING_OPTIONS.find((opt) => opt.id === id);
  return found ? found.label : 'Indifférent';
}

function getServiceLabel(service) {
  return service === 'dejeuner' ? 'Déjeuner' : 'Dîner';
}

const ReservationDrawer = ({ isOpen, onClose }) => {
  const initialDefault = useMemo(() => getDefaultDateAndService([]), []);
  const { dateStr: todayStr } = useMemo(() => getParisNow(), []);
  const maxDateStr = useMemo(() => getMaxBookingDate(), []);
  const quickDates = useMemo(() => getQuickOpenDates(4), []);

  const [closedSlots, setClosedSlots] = useState([]);
  const [guests, setGuests] = useState('2');
  const [dateStr, setDateStr] = useState(initialDefault.dateStr);
  const [service, setService] = useState(initialDefault.service);
  const [selectedTime, setSelectedTime] = useState('');
  const [seating, setSeating] = useState('indifferent');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);
  const [copied, setCopied] = useState(false);

  const slots = useMemo(
    () => getAvailableSlots(dateStr, service, closedSlots),
    [dateStr, service, closedSlots]
  );

  // Maintient automatiquement un horaire valide quand date / service / fermetures changent
  useEffect(() => {
    const firstOpen = slots.find((s) => !s.disabled);
    const currentStillValid = slots.some((s) => s.time === selectedTime && !s.disabled);
    if (!currentStillValid) {
      setSelectedTime(firstOpen ? firstOpen.time : '');
    }
  }, [slots, selectedTime]);

  // Verrouillage du scroll, touche Escape et chargement non-bloquant des fermetures
  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    let cancelled = false;
    if (RESERVATION_ENDPOINT) {
      fetch(`${RESERVATION_ENDPOINT}?action=availability`, {
        method: 'GET',
        redirect: 'follow',
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (!cancelled && data && data.ok && Array.isArray(data.closedSlots)) {
            setClosedSlots(data.closedSlots);
          }
        })
        .catch(() => {
          // Dégradation silencieuse si la vérification préalable échoue
        });
    }

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isLargeGroup = guests === '9+';
  const mondaySelected = isMonday(dateStr);
  const hasAnyOpenSlot = slots.some((s) => !s.disabled);

  const handleDateChange = (nextDate) => {
    setDateStr(nextDate);
    setErrorMsg('');

    if (nextDate && !isMonday(nextDate)) {
      const currentOpen = getAvailableSlots(nextDate, service, closedSlots).some((s) => !s.disabled);
      if (!currentOpen) {
        const altService = service === 'dejeuner' ? 'diner' : 'dejeuner';
        const altOpen = getAvailableSlots(nextDate, altService, closedSlots).some((s) => !s.disabled);
        if (altOpen) {
          setService(altService);
        }
      }
    }
  };

  const handleCopySummary = async () => {
    if (!submittedData) return;
    const lines = [
      'Demande de réservation — Le Mandarin Saint-Germain',
      `Date : ${formatFrenchDate(submittedData.date)}`,
      `Service : ${getServiceLabel(submittedData.service)} à ${submittedData.time}`,
      `Convives : ${submittedData.guests} ${submittedData.guests === 1 ? 'personne' : 'personnes'}`,
      `Emplacement : ${getSeatingLabel(submittedData.seating)}`,
      `Nom : ${submittedData.name}`,
      `Téléphone : ${submittedData.phone}`,
      `Email : ${submittedData.email}`,
    ];
    if (submittedData.notes) {
      lines.push(`Précision : ${submittedData.notes}`);
    }
    const text = lines.join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (isLargeGroup) return;

    const guestCount = parseInt(guests, 10);
    if (Number.isNaN(guestCount) || guestCount < 1 || guestCount > MAX_ONLINE_GUESTS) {
      setErrorMsg('Merci de sélectionner entre 1 et 8 convives pour réserver en ligne.');
      return;
    }

    if (!dateStr || dateStr < todayStr) {
      setErrorMsg('Merci de choisir une date à partir d’aujourd’hui.');
      return;
    }

    if (mondaySelected) {
      setErrorMsg('La maison est fermée le lundi. Merci de choisir un jour du mardi au dimanche.');
      return;
    }

    const validSlot = slots.find((s) => s.time === selectedTime && !s.disabled);
    if (!validSlot) {
      setErrorMsg('Merci de sélectionner un horaire disponible.');
      return;
    }

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedNotes = notes.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Merci d’indiquer votre prénom et votre nom.');
      return;
    }

    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (phoneDigits.length < 8) {
      setErrorMsg('Merci d’indiquer un numéro de téléphone valide afin que nous puissions vous joindre si besoin.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Merci d’indiquer une adresse email valide pour recevoir votre confirmation.');
      return;
    }

    const payload = {
      date: dateStr,
      service,
      time: selectedTime,
      guests: guestCount,
      seating,
      name: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      notes: trimmedNotes,
      website: honeypot,
    };

    if (!RESERVATION_ENDPOINT) {
      setSubmittedData({
        mode: 'phone-fallback',
        ...payload,
      });
      setCopied(false);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(RESERVATION_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        redirect: 'follow',
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (data && data.ok) {
        setSubmittedData({
          mode: 'online',
          id: data.id || '',
          ...payload,
        });
      } else {
        setErrorMsg(
          (data && data.message) ||
            'Impossible d’enregistrer la demande pour le moment. Vous pouvez appeler le restaurant directement.'
        );
      }
    } catch {
      setErrorMsg(
        'La connexion au service de réservation a échoué. Merci de réessayer ou d’appeler directement la salle.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-lacquer/70 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl h-full bg-paper text-ink border-l border-rule flex flex-col overflow-hidden"
      >
        {/* En-tête fixe du tiroir */}
        <div className="px-6 sm:px-8 py-5 border-b border-rule flex items-start justify-between gap-4 bg-paper shrink-0">
          <div className="flex items-center gap-3.5">
            <SealStamp size="sm" />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-vermilion">
                Le Mandarin · 5 Rue de Montfaucon
              </p>
              <h2
                id="reservation-drawer-title"
                className="font-serif text-3xl text-ink font-medium leading-tight"
              >
                Réserver une table
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la réservation"
            className="p-2 -mr-2 text-ink-muted hover:text-vermilion transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Corps scrollable */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7">
          {submittedData ? (
            <div className="space-y-6">
              <div className="flex items-start gap-4 pb-6 border-b border-rule">
                <SealStamp size="md" />
                <div>
                  {submittedData.id && (
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion mb-1">
                      Réf. {submittedData.id}
                    </p>
                  )}
                  <h3 className="font-serif text-3xl text-ink font-medium leading-snug">
                    {submittedData.mode === 'online'
                      ? 'Demande enregistrée'
                      : 'Récapitulatif prêt à confirmer'}
                  </h3>
                  <p className="text-sm text-ink-soft leading-relaxed mt-2">
                    {submittedData.mode === 'online'
                      ? 'Votre demande a bien été transmise à la famille Lam. Vous recevrez un email de confirmation dès validation de votre table.'
                      : 'La validation en ligne est en cours d’activation — finalisez votre table par téléphone en un geste avec votre récapitulatif ci-dessous.'}
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-rule border-t border-b border-rule text-sm">
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Date
                  </dt>
                  <dd className="col-span-8 text-ink font-medium">
                    {formatFrenchDate(submittedData.date)}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Service
                  </dt>
                  <dd className="col-span-8 text-ink font-medium">
                    {getServiceLabel(submittedData.service)} · {submittedData.time}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Couverts
                  </dt>
                  <dd className="col-span-8 text-ink">
                    {submittedData.guests}{' '}
                    {submittedData.guests === 1 ? 'personne' : 'personnes'}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Emplacement
                  </dt>
                  <dd className="col-span-8 text-ink">
                    {getSeatingLabel(submittedData.seating)}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Nom
                  </dt>
                  <dd className="col-span-8 text-ink">{submittedData.name}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Téléphone
                  </dt>
                  <dd className="col-span-8 text-ink font-mono">{submittedData.phone}</dd>
                </div>
                <div className="py-3 grid grid-cols-12 gap-3">
                  <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    Email
                  </dt>
                  <dd className="col-span-8 text-ink break-all">{submittedData.email}</dd>
                </div>
                {submittedData.notes && (
                  <div className="py-3 grid grid-cols-12 gap-3">
                    <dt className="col-span-4 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                      Précision
                    </dt>
                    <dd className="col-span-8 text-ink-soft">{submittedData.notes}</dd>
                  </div>
                )}
              </dl>

              {submittedData.mode === 'online' ? (
                <div className="space-y-4 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-4 bg-ink hover:bg-ink-soft text-paper transition-colors text-xs uppercase tracking-[0.18em] font-medium"
                  >
                    Fermer
                  </button>
                  <p className="text-xs text-ink-muted text-center">
                    Besoin de modifier dans l’heure ? Appelez le{' '}
                    <a
                      href={RESTAURANT_PHONE_HREF}
                      className="text-vermilion hover:text-vermilion-dark font-medium underline underline-offset-2"
                    >
                      {RESTAURANT_PHONE_DISPLAY}
                    </a>
                    .
                  </p>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <a
                    href={RESTAURANT_PHONE_HREF}
                    className="w-full py-4 bg-vermilion hover:bg-vermilion-dark text-paper transition-colors text-xs uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-2.5"
                  >
                    <Phone size={15} aria-hidden="true" />
                    <span>Appeler le {RESTAURANT_PHONE_DISPLAY}</span>
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="py-3 px-4 border border-rule bg-paper hover:border-ink text-ink transition-colors text-xs uppercase tracking-[0.15em] font-medium inline-flex items-center justify-center gap-2"
                    >
                      {copied ? (
                        <>
                          <Check size={14} className="text-vermilion" aria-hidden="true" />
                          <span>Récapitulatif copié</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" />
                          <span>Copier le récapitulatif</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="py-3 px-4 border border-rule bg-paper hover:border-ink text-ink-soft hover:text-ink transition-colors text-xs uppercase tracking-[0.15em] font-medium"
                    >
                      Modifier ma demande
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Étape 01 — Couverts */}
              <fieldset>
                <legend className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-3">
                  01 / Nombre de convives
                </legend>
                <div className="grid grid-cols-5 sm:grid-cols-9 gap-2">
                  {GUEST_OPTIONS.map((opt) => {
                    const active = guests === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setGuests(opt);
                          setErrorMsg('');
                        }}
                        aria-pressed={active}
                        className={`py-2.5 font-mono text-sm border transition-colors ${
                          active
                            ? 'bg-ink text-paper border-ink font-medium'
                            : 'bg-paper text-ink border-rule hover:border-ink'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {isLargeGroup && (
                  <div className="mt-4 bg-paper-alt border border-rule p-5 space-y-4">
                    <div>
                      <p className="font-serif text-2xl text-ink font-medium leading-snug">
                        Grandes tablées (9 convives et plus)
                      </p>
                      <p className="text-sm text-ink-soft leading-relaxed mt-1.5">
                        Pour préparer au mieux l’accueil de votre groupe et dresser votre table en salle, nous organisons ces réservations directement par téléphone avec la famille Lam.
                      </p>
                    </div>
                    <a
                      href={RESTAURANT_PHONE_HREF}
                      className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 bg-vermilion hover:bg-vermilion-dark text-paper transition-colors text-xs uppercase tracking-[0.18em] font-medium"
                    >
                      <Phone size={14} aria-hidden="true" />
                      <span>Appeler le {RESTAURANT_PHONE_DISPLAY}</span>
                    </a>
                  </div>
                )}
              </fieldset>

              {!isLargeGroup && (
                <>
                  {/* Étape 02 — Date */}
                  <fieldset>
                    <legend className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-3">
                      02 / Date souhaitée
                    </legend>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                      {quickDates.map((d) => {
                        const active = dateStr === d;
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => handleDateChange(d)}
                            aria-pressed={active}
                            className={`py-2.5 px-2 text-xs font-medium border transition-colors truncate ${
                              active
                                ? 'bg-ink text-paper border-ink'
                                : 'bg-paper text-ink-soft border-rule hover:border-ink hover:text-ink'
                            }`}
                          >
                            {formatShortQuickDate(d, todayStr)}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-3">
                      <label
                        htmlFor="reservation-date-input"
                        className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted shrink-0 inline-flex items-center gap-1.5"
                      >
                        <Calendar size={14} aria-hidden="true" />
                        <span>Autre date</span>
                      </label>
                      <input
                        id="reservation-date-input"
                        type="date"
                        value={dateStr}
                        min={todayStr}
                        max={maxDateStr}
                        onChange={(e) => handleDateChange(e.target.value)}
                        className="flex-1 bg-paper border border-rule focus:border-ink focus:outline-none px-3.5 py-2.5 text-sm text-ink font-mono"
                      />
                    </div>

                    {mondaySelected && (
                      <p className="mt-2.5 text-sm text-vermilion font-medium">
                        La maison est fermée le lundi. Merci de choisir un jour du mardi au dimanche.
                      </p>
                    )}
                  </fieldset>

                  {/* Étape 03 — Service & Horaire */}
                  <fieldset>
                    <legend className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-3">
                      03 / Service &amp; Horaire
                    </legend>

                    <div
                      role="tablist"
                      aria-label="Choix du service"
                      className="flex gap-6 border-b border-rule mb-4"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={service === 'dejeuner'}
                        onClick={() => {
                          setService('dejeuner');
                          setErrorMsg('');
                        }}
                        className={`pb-2.5 text-xs uppercase tracking-[0.16em] font-medium border-b-2 transition-colors ${
                          service === 'dejeuner'
                            ? 'border-vermilion text-ink'
                            : 'border-transparent text-ink-muted hover:text-ink'
                        }`}
                      >
                        Déjeuner (12h–14h)
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={service === 'diner'}
                        onClick={() => {
                          setService('diner');
                          setErrorMsg('');
                        }}
                        className={`pb-2.5 text-xs uppercase tracking-[0.16em] font-medium border-b-2 transition-colors ${
                          service === 'diner'
                            ? 'border-vermilion text-ink'
                            : 'border-transparent text-ink-muted hover:text-ink'
                        }`}
                      >
                        Dîner (18h30–22h)
                      </button>
                    </div>

                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {slots.map((slot) => {
                        const active = selectedTime === slot.time && !slot.disabled;
                        return (
                          <button
                            key={slot.time}
                            type="button"
                            disabled={slot.disabled}
                            onClick={() => {
                              setSelectedTime(slot.time);
                              setErrorMsg('');
                            }}
                            title={slot.reason || undefined}
                            aria-pressed={active}
                            className={`font-mono text-sm py-2.5 border transition-colors ${
                              slot.disabled
                                ? 'border-rule/60 text-ink-muted opacity-40 cursor-not-allowed line-through'
                                : active
                                  ? 'bg-ink text-paper border-ink font-medium'
                                  : 'bg-paper text-ink border-rule hover:border-ink'
                            }`}
                          >
                            {slot.time}
                          </button>
                        );
                      })}
                    </div>

                    {!mondaySelected && !hasAnyOpenSlot && (
                      <p className="mt-3 text-sm text-ink-soft">
                        Plus de créneau disponible sur ce service — essayez l’autre service, une autre date, ou appelez le{' '}
                        <a
                          href={RESTAURANT_PHONE_HREF}
                          className="text-vermilion underline underline-offset-2 font-medium"
                        >
                          {RESTAURANT_PHONE_DISPLAY}
                        </a>
                        .
                      </p>
                    )}

                    {/* Préférence d'emplacement */}
                    <div className="mt-5">
                      <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted mb-2.5">
                        Emplacement souhaité (optionnel)
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {SEATING_OPTIONS.map((opt) => {
                          const active = seating === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setSeating(opt.id)}
                              aria-pressed={active}
                              className={`py-2 px-3 text-xs border transition-colors ${
                                active
                                  ? 'bg-ink text-paper border-ink font-medium'
                                  : 'bg-paper text-ink-soft border-rule hover:border-ink hover:text-ink'
                              }`}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </fieldset>

                  {/* Étape 04 — Vos coordonnées */}
                  <fieldset className="space-y-4">
                    <legend className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted mb-1">
                      04 / Vos coordonnées
                    </legend>

                    <div>
                      <label
                        htmlFor="reservation-name"
                        className="block text-xs uppercase tracking-[0.14em] text-ink-soft font-medium mb-1.5"
                      >
                        Prénom et Nom *
                      </label>
                      <input
                        id="reservation-name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="Ex. Camille Laurent"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-paper border border-rule focus:border-ink focus:outline-none px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="reservation-phone"
                          className="block text-xs uppercase tracking-[0.14em] text-ink-soft font-medium mb-1.5"
                        >
                          Téléphone *
                        </label>
                        <input
                          id="reservation-phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="06 12 34 56 78"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-paper border border-rule focus:border-ink focus:outline-none px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="reservation-email"
                          className="block text-xs uppercase tracking-[0.14em] text-ink-soft font-medium mb-1.5"
                        >
                          Email *
                        </label>
                        <input
                          id="reservation-email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="camille@exemple.fr"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-paper border border-rule focus:border-ink focus:outline-none px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="reservation-notes"
                        className="block text-xs uppercase tracking-[0.14em] text-ink-soft font-medium mb-1.5"
                      >
                        Allergie ou précision (optionnel)
                      </label>
                      <textarea
                        id="reservation-notes"
                        rows={2}
                        placeholder="Allergie alimentaire, poussette, occasion particulière…"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="w-full bg-paper border border-rule focus:border-ink focus:outline-none px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 resize-none"
                      />
                    </div>

                    {/* Honeypot anti-spam */}
                    <input
                      type="text"
                      name="website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                      aria-hidden="true"
                      className="hidden"
                    />
                  </fieldset>

                  {errorMsg && (
                    <div
                      role="alert"
                      className="border border-vermilion bg-paper-alt p-3.5 text-sm text-vermilion space-y-1.5"
                    >
                      <p>{errorMsg}</p>
                      <p className="text-xs text-ink-soft">
                        Vous pouvez également joindre la salle au{' '}
                        <a
                          href={RESTAURANT_PHONE_HREF}
                          className="text-vermilion font-medium underline underline-offset-2"
                        >
                          {RESTAURANT_PHONE_DISPLAY}
                        </a>
                        .
                      </p>
                    </div>
                  )}

                  <div className="space-y-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting || mondaySelected || !hasAnyOpenSlot}
                      className="w-full py-4 bg-vermilion hover:bg-vermilion-dark disabled:opacity-50 disabled:cursor-not-allowed text-paper text-xs uppercase tracking-[0.18em] font-medium transition-colors"
                    >
                      {RESERVATION_ENDPOINT
                        ? isSubmitting
                          ? 'Envoi en cours…'
                          : 'Envoyer ma demande de réservation'
                        : 'Préparer ma réservation'}
                    </button>

                    <p className="text-xs text-ink-muted text-center leading-relaxed">
                      Demande validée par la famille Lam par email. Pour une table dans l’heure :{' '}
                      <a
                        href={RESTAURANT_PHONE_HREF}
                        className="text-ink hover:text-vermilion font-mono transition-colors underline underline-offset-2 whitespace-nowrap"
                      >
                        {RESTAURANT_PHONE_DISPLAY}
                      </a>
                      .
                    </p>
                  </div>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservationDrawer;
