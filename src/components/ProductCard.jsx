import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ProductPedestalTile } from './ProductIllustration';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink, siteConfig } from '../data/site';

/**
 * Clinical white product card:
 * 1px border, 16px radius, flat tint block visual on a simple ground line,
 * category chip, name, one-line benefit, pack size, full ₹ price, compact navy pill CTA, and Details link.
 */
export default function ProductCard({
  product,
  onOpenDetails,
  showDetailsLink = true,
}) {
  const hasPrice = product.price != null;
  const priceText = hasPrice ? `, ₹${product.price}` : '';
  const waHref = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I would like to enquire about ${product.name} (${product.dosageForm}${priceText}, ${product.packSize}).`
  );

  return (
    <article className="flex h-full flex-col rounded-card border border-surfaceBorder bg-white p-6 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-card">
      {/* Flat Tint Product Block */}
      <ProductPedestalTile product={product} />

      {/* Product Copy */}
      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex rounded-full bg-warm px-2.5 py-1 text-xs font-semibold text-navy-900">
            {product.categoryChip}
          </span>
          <span className="text-xs font-medium text-teal-600">{product.dosageForm}</span>
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-[-0.02em] text-navy-900">
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-bodyText">
          {product.shortDescription}
        </p>

        <p className="mt-2.5 text-xs font-medium text-bodyText">
          Pack: <span className="text-navy-900">{product.packSize}</span>
        </p>

        {/* Full Price + Actions */}
        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between border-t border-surfaceBorder pt-4">
            <div>
              {hasPrice ? (
                <>
                  <p className="text-xl font-bold text-navy-900">₹ {product.price}</p>
                  <p className="text-[0.72rem] text-bodyText">MRP inclusive of all taxes</p>
                </>
              ) : (
                <>
                  <p className="text-base font-bold text-navy-900">MRP on Enquiry</p>
                  <p className="text-[0.72rem] text-bodyText">Contact us for current MRP</p>
                </>
              )}
            </div>

            {showDetailsLink && onOpenDetails && (
              <button
                type="button"
                onClick={() => onOpenDetails(product)}
                aria-label={`View clinical details for ${product.name}`}
                className="inline-flex min-h-[44px] items-center text-sm font-semibold text-teal-600 underline decoration-teal-600/40 underline-offset-4 transition-colors hover:text-navy-900"
              >
                Details
              </button>
            )}
          </div>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
            <span>Enquire on WhatsApp</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </article>
  );
}
