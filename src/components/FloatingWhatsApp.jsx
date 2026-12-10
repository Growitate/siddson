import React from 'react';
import { buildWhatsAppLink, siteConfig } from '../data/site';
import { WhatsAppBadgeIcon } from './WhatsAppIcon';

/**
 * Official bottom-right floating WhatsApp action button using the authentic
 * WhatsApp circular emblem (#25D366 + white mark).
 */
export default function FloatingWhatsApp() {
  const href = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I would like to connect regarding your pharmaceutical brands.`
  );

  return (
    <div className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 sm:bottom-6 sm:right-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Siddson™ Pharmaceuticals on WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full shadow-[0_6px_20px_rgba(37,211,102,0.38)] transition-transform duration-200 hover:scale-105 focus-visible:ring-offset-2"
      >
        <span className="pointer-events-none absolute right-16 hidden whitespace-nowrap rounded-full bg-navy-900 px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-card transition-opacity duration-200 group-hover:opacity-100 sm:block">
          WhatsApp Us
        </span>
        <WhatsAppBadgeIcon className="h-14 w-14" />
      </a>
    </div>
  );
}
