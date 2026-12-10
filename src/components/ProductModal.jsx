import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Package, Pill, ShieldAlert, X } from 'lucide-react';
import { buildWhatsAppLink, siteConfig } from '../data/site';
import WhatsAppIcon from './WhatsAppIcon';

/**
 * Accessible product details modal with Escape close and focus restoration.
 * Balanced 50/50 split on desktop: large uncropped product showcase on the left,
 * evenly sized description and specifications on the right.
 */
export default function ProductModal({ product, onClose }) {
  const closeBtnRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!product) return;

    const prevActive = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 40);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      if (prevActive && typeof prevActive.focus === 'function') {
        prevActive.focus();
      }
    };
  }, [product, onClose]);

  const medicalAdvisory = (
    <div className="flex items-start gap-2.5 rounded-xl border border-surfaceBorder bg-warm/60 p-3.5 text-xs leading-relaxed text-bodyText">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
      <p>{siteConfig.productModalDisclaimer}</p>
    </div>
  );

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-900/45"
          />

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 max-h-[92vh] max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-[20px] border border-surfaceBorder bg-white p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-card sm:rounded-[20px] sm:p-8"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-surfaceBorder bg-white text-navy-900 transition-colors hover:bg-warm sm:right-5 sm:top-5 sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12 md:gap-8">
              {/* Left Column: Large Product Visual + Desktop Advisory */}
              <div className="flex flex-col gap-4 md:col-span-6">
                <div className="flex min-h-[280px] flex-1 items-center justify-center overflow-hidden rounded-2xl border border-surfaceBorder bg-warm/70 p-4 sm:min-h-[360px] sm:p-5">
                  <img
                    src={product.image}
                    alt={`${product.name} ${product.dosageForm} — ${product.category}`}
                    loading="eager"
                    decoding="async"
                    className="max-h-[420px] w-full rounded-xl object-contain object-center"
                  />
                </div>

                <div className="hidden md:block">{medicalAdvisory}</div>
              </div>

              {/* Right Column: Evenly Sized Product Details & CTA */}
              <div className="flex flex-col justify-between md:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 pr-12">
                    <span className="eyebrow-chip">{product.category}</span>
                    <span className="text-sm font-semibold text-teal-600">
                      {product.dosageForm}
                    </span>
                  </div>

                  <h2
                    id="product-modal-title"
                    className="mt-3 pr-10 text-2xl font-bold tracking-[-0.02em] text-navy-900 sm:text-[1.75rem]"
                  >
                    {product.name}
                  </h2>

                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-b border-surfaceBorder pb-4">
                    {product.price != null ? (
                      <>
                        <span className="text-xl font-bold text-navy-900">₹ {product.price}</span>
                        <span className="text-sm text-bodyText">MRP inclusive of all taxes</span>
                      </>
                    ) : (
                      <>
                        <span className="text-lg font-bold text-navy-900">MRP on Enquiry</span>
                        <span className="text-sm text-bodyText">Contact us for current MRP</span>
                      </>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-bodyText">
                    {product.description}
                  </p>

                  <div className="mt-5 space-y-3.5 rounded-card border border-surfaceBorder bg-warm p-4 text-sm leading-relaxed sm:p-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-navy-900">Key Benefit: </span>
                        <span className="text-bodyText">{product.keyBenefit}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border-t border-surfaceBorder pt-3.5">
                      <Package
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-navy-900">Pack Size: </span>
                        <span className="text-bodyText">{product.packSize}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 border-t border-surfaceBorder pt-3.5">
                      <Pill
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                        aria-hidden="true"
                      />
                      <div>
                        <span className="font-semibold text-navy-900">Composition: </span>
                        <span className="text-bodyText">{product.composition}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  <div className="md:hidden">{medicalAdvisory}</div>

                  <a
                    href={buildWhatsAppLink(
                      `Hello ${siteConfig.brandDisplayName}, I would like more details and availability for ${product.name} (${product.packSize}${product.price != null ? `, ₹${product.price}` : ''}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                    <span>Enquire on WhatsApp</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
