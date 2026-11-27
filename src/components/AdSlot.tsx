import React, { useEffect, useRef } from 'react';

interface AdSlotProps {
  slot: string;
  format?: 'horizontal' | 'rectangle' | 'auto';
  label?: string;
}

/**
 * Google AdSense slot.
 * Renders NOTHING until VITE_ADSENSE_CLIENT is set (e.g. ca-pub-1234567890123456).
 * That keeps the site clean before approval and avoids invalid impressions.
 * After approval: set VITE_ADSENSE_CLIENT in .env.local / Vercel env vars,
 * create the ad units in AdSense, and replace the data-ad-slot values below
 * with your real slot IDs. See ADSENSE_SETUP.md.
 */
declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

export const AdSlot: React.FC<AdSlotProps> = ({ slot, format = 'auto', label = 'Advertisement' }) => {
  const client = (import.meta as unknown as { env: Record<string, string | undefined> }).env?.VITE_ADSENSE_CLIENT;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!client || !ref.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense not loaded yet — harmless, it retries on next render.
    }
  }, [client]);

  if (!client) return null;

  return (
    <div className="w-full max-w-4xl mx-auto my-6" aria-label={label}>
      <p className="text-[10px] uppercase tracking-wider text-slate-400 text-center mb-1">{label}</p>
      <ins
        ref={ref as never}
        className="adsbygoogle"
        style={{ display: 'block', minHeight: format === 'horizontal' ? 90 : 250 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format === 'auto' ? 'auto' : format}
        data-full-width-responsive="true"
      />
    </div>
  );
};
