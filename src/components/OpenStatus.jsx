import React, { useState, useEffect } from 'react';

const OpenStatus = ({ variant = 'paper' }) => {
  const [status, setStatus] = useState({ loaded: false, isOpen: false, detail: '' });

  useEffect(() => {
    const checkStatus = () => {
      const now = new Date();
      const parts = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Paris',
        hour: '2-digit',
        minute: '2-digit',
      }).formatToParts(now);

      let hour = 0;
      let minute = 0;
      for (const part of parts) {
        if (part.type === 'hour') hour = parseInt(part.value, 10);
        if (part.type === 'minute') minute = parseInt(part.value, 10);
      }

      const timeInMinutes = hour * 60 + minute;
      const isLunchOpen = timeInMinutes >= 720 && timeInMinutes < 900;
      const isDinnerOpen = timeInMinutes >= 1080 && timeInMinutes < 1380;

      const currentDay = new Intl.DateTimeFormat('fr-FR', {
        timeZone: 'Europe/Paris',
        weekday: 'long',
      })
        .format(now)
        .toLowerCase();

      if (currentDay === 'lundi') {
        setStatus({ loaded: true, isOpen: false, detail: 'Fermé le lundi' });
      } else if (isLunchOpen) {
        setStatus({ loaded: true, isOpen: true, detail: "Service du midi jusqu'à 15h" });
      } else if (isDinnerOpen) {
        setStatus({ loaded: true, isOpen: true, detail: "Service du soir jusqu'à 23h" });
      } else if (timeInMinutes < 720) {
        setStatus({ loaded: true, isOpen: false, detail: 'Ouvre à 12h00' });
      } else if (timeInMinutes < 1080) {
        setStatus({ loaded: true, isOpen: false, detail: 'Ouvre à 18h00' });
      } else {
        setStatus({ loaded: true, isOpen: false, detail: 'Fermé ce soir' });
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  if (!status.loaded) {
    return (
      <span className="font-mono text-xs uppercase tracking-wider opacity-60">
        Mar–Dim · 12h–15h &amp; 18h–23h
      </span>
    );
  }

  if (variant === 'hero') {
    return (
      <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-paper">
        <span
          className={`w-2 h-2 rounded-full shrink-0 ${
            status.isOpen ? 'bg-emerald-400' : 'bg-paper/40'
          }`}
        />
        <span className="font-medium">
          {status.isOpen ? 'Ouvert' : 'Fermé'}
        </span>
        <span className="text-paper/65 hidden sm:inline">· {status.detail}</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider mt-3">
      <span
        className={`w-2 h-2 rounded-full shrink-0 ${
          status.isOpen ? 'bg-emerald-700' : 'bg-vermilion'
        }`}
      />
      <span className={status.isOpen ? 'text-emerald-900 font-medium' : 'text-vermilion font-medium'}>
        {status.isOpen ? 'Ouvert actuellement' : 'Fermé actuellement'}
      </span>
      <span className="text-ink-muted">· {status.detail}</span>
    </div>
  );
};

export default OpenStatus;
