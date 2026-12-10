import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Phone } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageTransition from '../components/PageTransition';
import { PillButton, Reveal } from '../components/MotionPrimitives';
import { siteConfig } from '../data/site';

export default function PrivacyPolicy() {
  return (
    <PageTransition>
      <SeoHead
        title="Privacy Policy"
        description="Plain-language Privacy Policy for SIDDSON™ PHARMACEUTICALS PVT. LTD detailing how enquiry information is handled."
      />

      <section className="section-padding bg-warm">
        <div className="site-container max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-bodyText"
          >
            <Link to="/" className="transition-colors hover:text-navy-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span className="font-semibold text-navy-900" aria-current="page">
              Privacy Policy
            </span>
          </nav>

          <Reveal>
            <div className="mt-6 rounded-card border border-surfaceBorder bg-white p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-surfaceBorder pb-6">
                <div className="flex items-center gap-4">
                  <img
                    src="/images/siddson-logo.png"
                    alt="SIDDSON™ Pharmaceuticals official logo"
                    decoding="async"
                    className="h-16 w-16 shrink-0 rounded-full object-contain sm:h-[72px] sm:w-[72px]"
                  />
                  <div>
                    <span className="eyebrow-chip">Legal Notice</span>
                    <h1 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl">
                      Privacy Policy
                    </h1>
                  </div>
                </div>
                <span className="rounded-full bg-warm px-3.5 py-1 text-xs font-semibold text-navy-900">
                  Last Updated: {siteConfig.privacyLastUpdated}
                </span>
              </div>

              <div className="mt-8 space-y-6 text-base leading-relaxed text-bodyText">
                <p>
                  At <strong className="text-navy-900">{siteConfig.brandFullName}</strong>, we
                  respect your privacy and maintain transparent data practices. This policy
                  explains what information is collected through this website and how it is used.
                </p>

                <div>
                  <h2 className="text-lg font-bold text-navy-900">1. Information Collected</h2>
                  <p className="mt-2">
                    This is a static informational website. We do not maintain user accounts,
                    online checkouts or advertising trackers. When you complete the enquiry form on
                    the About &amp; Contact page, your{' '}
                    <strong className="text-navy-900">Name, Phone Number and Message</strong> are
                    formatted locally in your browser into a WhatsApp message addressed to our
                    official number ({siteConfig.phoneDisplay}) and are not stored on a web server.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-navy-900">
                    2. How We Use Your Information
                  </h2>
                  <p className="mt-2">
                    Information shared with us over WhatsApp or telephone is used solely to answer
                    product questions, provide availability or stockist information and offer
                    customer support.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-navy-900">
                    3. No Sale of Personal Data
                  </h2>
                  <p className="mt-2">
                    We do not sell, rent, lease or disclose your telephone number or enquiry
                    details to third parties for marketing purposes.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-navy-900">4. External Platforms</h2>
                  <p className="mt-2">
                    Selecting WhatsApp or Instagram links opens those third-party services, which
                    are governed by their respective privacy policies.
                  </p>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-navy-900">
                    5. Requesting Data Removal
                  </h2>
                  <p className="mt-2">
                    You may request deletion of any enquiry messages or contact details shared with
                    us by contacting{' '}
                    <strong className="text-navy-900">{siteConfig.contactPerson}</strong> at{' '}
                    <a
                      href={siteConfig.phoneHref}
                      className="font-semibold text-navy-900 underline underline-offset-2 hover:text-teal-600"
                    >
                      {siteConfig.phoneFormatted}
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-surfaceBorder pt-6">
                <Link
                  to="/"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-teal-600"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </Link>
                <PillButton
                  href={siteConfig.phoneHref}
                  variant="secondary"
                  size="sm"
                  icon={Phone}
                  showArrow={false}
                >
                  Contact {siteConfig.phoneDisplay}
                </PillButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
