import React from 'react';
import { Award, Building2, FileCheck2, FlaskConical, ShieldCheck } from 'lucide-react';
import { certifications, certificationsMeta } from '../data/certifications';
import { Reveal } from './MotionPrimitives';

const ICON_MAP = {
  shield: ShieldCheck,
  award: Award,
  fileCheck: FileCheck2,
  building: Building2,
  flask: FlaskConical,
};

function CertCard({ cert, ariaHidden = false }) {
  const Icon = ICON_MAP[cert.badgeType] || ShieldCheck;

  return (
    <div
      aria-hidden={ariaHidden ? 'true' : undefined}
      className="group flex h-full flex-col justify-between rounded-card border border-surfaceBorder bg-white p-5 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-card"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-warm text-bodyText grayscale transition-all duration-200 group-hover:bg-blockMint group-hover:text-teal-600 group-hover:grayscale-0">
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.06em] text-bodyText transition-colors group-hover:text-teal-600">
          {cert.code}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-sm font-bold leading-snug text-navy-900">{cert.title}</p>
        <p className="mt-1 text-xs text-bodyText">{cert.subtitle}</p>
      </div>

      {cert.isPlaceholder && (
        <p className="mt-3 border-t border-surfaceBorder pt-2.5 text-[0.68rem] font-medium text-bodyText/80">
          Certificate slot
        </p>
      )}
    </div>
  );
}

/**
 * Trust & Compliance section on bg-warm:
 * Static 5-column grid on desktop (lg+), smooth horizontal marquee on mobile/tablet only.
 * Driven by src/data/certifications.js so the client can replace placeholders easily.
 */
export default function CertificationsMarquee() {
  const mobileTrack = [...certifications, ...certifications];

  return (
    <section aria-labelledby="trust-compliance-heading" className="section-padding bg-warm">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow-chip">{certificationsMeta.sectionEyebrow}</span>
              <h2
                id="trust-compliance-heading"
                className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl"
              >
                {certificationsMeta.sectionHeading}
              </h2>
            </div>
            <p className="max-w-md text-sm text-bodyText">
              Third-party manufacturing standards and regulatory compliance checkpoints across our
              supply chain.
            </p>
          </div>
        </Reveal>

        {/* Desktop: Static 5-column structured grid */}
        <div className="mt-10 hidden grid-cols-5 gap-6 lg:grid">
          {certifications.map((cert) => (
            <CertCard key={cert.id} cert={cert} />
          ))}
        </div>
      </div>

      {/* Mobile / Tablet: Horizontal marquee */}
      <div className="mt-8 overflow-hidden lg:hidden">
        <div className="marquee-track flex w-max gap-4 px-5 animate-marquee motion-reduce:w-auto motion-reduce:flex-wrap">
          {mobileTrack.map((cert, idx) => {
            const isDup = idx >= certifications.length;
            return (
              <div
                key={`${cert.id}-${idx}`}
                className={`w-[240px] shrink-0 ${isDup ? 'motion-reduce:hidden' : ''}`}
              >
                <CertCard cert={cert} ariaHidden={isDup} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
