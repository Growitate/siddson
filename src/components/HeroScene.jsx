import React from 'react';
import { CheckCircle2, Layers, MessageSquareQuote } from 'lucide-react';
import { reviews } from '../data/reviews';

/**
 * Clean clinical hero image panel:
 * Rounded-16px real pharmaceutical quality-testing photograph with two overlapping
 * white stat cards ("13+ Brands", "5 Therapeutic Areas") and a neutral review-slot card.
 * No 3D pedestals, no mouse parallax, no floating animations.
 */
export default function HeroScene() {
  const hasReviews = Array.isArray(reviews) && reviews.length > 0;
  const firstReview = hasReviews ? reviews[0] : null;

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      {/* Primary Clinical Image Panel */}
      <div className="relative overflow-hidden rounded-card border border-surfaceBorder bg-warm">
        <img
          src="/images/about-quality.jpg"
          alt="Pharmaceutical quality control bench with borosilicate glassware, white medicine bottles and capsules"
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/3] w-full object-cover object-center"
        />

        {/* Official Brand Seal + Quality Caption */}
        <div className="absolute left-3 top-3 inline-flex max-w-[calc(100%-1.5rem)] items-center gap-2.5 rounded-full border border-surfaceBorder bg-white/95 py-1.5 pl-1.5 pr-4 text-xs font-semibold text-navy-900 shadow-card sm:left-4 sm:top-4">
          <img
            src="/images/siddson-logo.png"
            alt="SIDDSON™ Pharmaceuticals official logo"
            decoding="async"
            className="h-10 w-10 shrink-0 rounded-full object-contain sm:h-11 sm:w-11"
          />
          <span>Quality-Assured Formulations</span>
        </div>
      </div>

      {/* Two Overlapping White Stat Cards + Review Slot */}
      <div className="relative z-10 mt-4 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 sm:-mt-10 sm:gap-4 sm:px-4">
        <div className="flex items-center gap-3 rounded-card border border-surfaceBorder bg-white p-4 shadow-card">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blockMint text-navy-900">
            <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="text-lg font-bold text-navy-900">13+ Brands</p>
            <p className="mt-0.5 text-xs text-bodyText">Quality-assured range</p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-card border border-surfaceBorder bg-white p-4 shadow-card">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blockBlue text-navy-900">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <p className="text-lg font-bold text-navy-900">5 Areas</p>
            <p className="mt-0.5 text-xs text-bodyText">Therapeutic focus</p>
          </div>
        </div>
      </div>

      {/* Compact Rating-Style Card Slot Ready for Future Verified Reviews */}
      <div className="mt-3 rounded-card border border-surfaceBorder bg-white p-4 shadow-card sm:mx-4">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blockLilac text-navy-900">
            <MessageSquareQuote className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            {firstReview ? (
              <>
                <p className="text-xs font-semibold text-navy-900">
                  {firstReview.author}
                  {firstReview.role ? ` · ${firstReview.role}` : ''}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs text-bodyText">
                  “{firstReview.quote}”
                </p>
              </>
            ) : (
              <>
                <p className="text-xs font-semibold text-navy-900">
                  Patient &amp; Chemist Feedback Slot
                </p>
                <p className="mt-0.5 text-xs text-bodyText">
                  Verified reviews from doctors, chemists and patients will display here once
                  collected.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
