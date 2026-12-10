import React from 'react';

export const BLOCK_TINT_MAP = {
  mint: { bgClass: 'bg-blockMint' },
  sky: { bgClass: 'bg-blockBlue' },
  lilac: { bgClass: 'bg-blockLilac' },
  peach: { bgClass: 'bg-blockMint' },
};

/**
 * Clean clinical product image frame displaying real high-resolution studio
 * product photography with a subtle 1px border and calm hover scale (no float animation).
 */
export function ProductPedestalTile({ product, compact = false }) {
  const palette = BLOCK_TINT_MAP[product.tint] || BLOCK_TINT_MAP.mint;
  const isContain = product.imageFit === 'contain';

  return (
    <div
      className={`group/img relative w-full overflow-hidden rounded-xl border border-surfaceBorder ${
        isContain ? 'bg-warm/70 p-2.5' : palette.bgClass
      } ${compact ? 'h-56' : 'h-60 sm:h-64'}`}
    >
      {isContain ? (
        <img
          src={product.image}
          alt={`${product.name} ${product.dosageForm} — ${product.category}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full rounded-lg object-contain object-center transition-transform duration-300 ease-out group-hover/img:scale-[1.03]"
        />
      ) : (
        <img
          src={product.image}
          alt={`${product.name} ${product.dosageForm} — ${product.category}`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover/img:scale-[1.03]"
        />
      )}
    </div>
  );
}
