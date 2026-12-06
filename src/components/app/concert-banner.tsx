'use client';

import { useEffect, useState } from 'react';

const concertDay = '2026-12-07';
const madridDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit',
});

export function ConcertBanner() {
  const [today, setToday] = useState<string | null>(null);

  useEffect(() => {
    const refresh = () => setToday(madridDate.format(new Date()));
    refresh();
    const timer = window.setInterval(refresh, 60_000);
    window.addEventListener('focus', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
    };
  }, []);

  if (today === null || today > concertDay) return null;

  const label = today === concertDay ? 'HOY' : today === '2026-12-06' ? 'MAÑANA' : '7 DE DICIEMBRE';

  return (
    <div className="bg-[#0a0a0a] px-4 py-2 shadow-lg sm:px-6 sm:py-3">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-left sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-medium text-amber-300 sm:text-base">
          {label} · 21:30 h · Garrett &amp; Band en la Residencia Militar de Cortadura · Cádiz
        </p>
        <a href="#eventos" className="inline-flex items-center justify-center rounded-none bg-primary px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground hover:bg-primary/90 sm:px-4 sm:py-2 sm:text-xs">
          Ver concierto
        </a>
      </div>
    </div>
  );
}
