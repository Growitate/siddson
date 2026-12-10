import React from 'react';
import { siteConfig } from '../data/site';

/**
 * Official SIDDSON™ Pharmaceuticals circular emblem paired with
 * "SIDDSON™ PHARMACEUTICALS PVT. LTD" in Plus Jakarta Sans.
 */
export default function BrandLogo({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) {
  const isLight = variant === 'light';
  const brandLabel = siteConfig.brandFullName.replace('PVT. LTD', 'PVT.\u00A0LTD');
  const emblemSize =
    size === 'lg'
      ? 'h-[76px] w-[76px] sm:h-20 sm:w-20'
      : 'h-14 w-14 sm:h-16 sm:w-16';

  return (
    <span className={`inline-flex min-w-0 items-center gap-3 sm:gap-3.5 select-none ${className}`}>
      <img
        src="/images/siddson-logo.png"
        alt=""
        aria-hidden="true"
        decoding="async"
        className={`${emblemSize} shrink-0 rounded-full object-contain ${
          isLight ? 'ring-1 ring-white/25' : ''
        }`}
      />

      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={`text-[0.8rem] font-bold leading-[1.2] tracking-[-0.015em] sm:text-[0.98rem] lg:text-[1.02rem] ${
            isLight ? 'text-white' : 'text-navy-900'
          }`}
        >
          {brandLabel}
        </span>
        {showTagline && (
          <span
            className={`mt-1 text-xs font-medium ${
              isLight ? 'text-white/75' : 'text-teal-600'
            }`}
          >
            {siteConfig.tagline}
          </span>
        )}
      </span>
    </span>
  );
}
