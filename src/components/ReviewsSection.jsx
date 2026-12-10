import React from 'react';
import { Quote } from 'lucide-react';
import { reviews } from '../data/reviews';
import { buildWhatsAppLink, siteConfig } from '../data/site';
import { PillButton, Reveal } from './MotionPrimitives';
import WhatsAppIcon from './WhatsAppIcon';

/**
 * Reusable clinical reviews section driven by src/data/reviews.js.
 * Displays verified reviews when populated, or a neutral quality commitment & feedback CTA.
 */
export default function ReviewsSection() {
  const feedbackWaUrl = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I would like to share my experience regarding your products.`
  );
  const hasReviews = Array.isArray(reviews) && reviews.length > 0;

  return (
    <section aria-labelledby="reviews-heading" className="section-padding bg-warm">
      <div className="site-container">
        <Reveal>
          <div className="max-w-2xl">
            <span className="eyebrow-chip">Feedback</span>
            <h2 id="reviews-heading" className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">
              What Patients and Chemists Say
            </h2>
          </div>
        </Reveal>

        {hasReviews ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((rev, idx) => (
              <article
                key={rev.id || idx}
                className="flex h-full flex-col rounded-card border border-surfaceBorder bg-white p-6"
              >
                <p className="text-sm leading-relaxed text-navy-900">“{rev.quote}”</p>
                <div className="mt-4 border-t border-surfaceBorder pt-4">
                  <p className="text-sm font-bold text-navy-900">{rev.author}</p>
                  {rev.role && <p className="text-xs text-bodyText">{rev.role}</p>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-card border border-surfaceBorder bg-white p-6 sm:p-8">
            <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-warm text-teal-600">
                  <Quote className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-navy-900">
                    Share Your Experience With Siddson™
                  </h3>
                  <p className="mt-1 max-w-xl text-sm text-bodyText">
                    Verified reviews from patients, retail chemists and doctors will be published
                    here as they are received.
                  </p>
                </div>
              </div>
              <PillButton href={feedbackWaUrl} external variant="primary" icon={WhatsAppIcon}>
                Share Feedback
              </PillButton>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
