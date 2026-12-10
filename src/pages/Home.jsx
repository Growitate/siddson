import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Bone,
  CheckCircle2,
  Flame,
  Headphones,
  Layers,
  Phone,
  Pill,
  Quote,
  ShieldCheck,
  ShieldPlus,
  Wind,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageTransition from '../components/PageTransition';
import HeroScene from '../components/HeroScene';
import CertificationsMarquee from '../components/CertificationsMarquee';
import BestSellersCarousel from '../components/BestSellersCarousel';
import ProductModal from '../components/ProductModal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { CountUp, PillButton, Reveal } from '../components/MotionPrimitives';
import { buildWhatsAppLink, siteConfig } from '../data/site';
import { products } from '../data/products';
import { reviews } from '../data/reviews';

const THERAPEUTIC_OFFERINGS = [
  {
    title: 'Weakness, Nutrition & Anaemia',
    category: 'Weakness & Anaemia',
    description:
      'Iron, multivitamin, L-Lysine syrup and DHA-fortified protein formulations to support haemoglobin, energy and recovery.',
    icon: Activity,
    chipBg: 'bg-chipYellow/70',
  },
  {
    title: 'Calcium & Bone Health',
    category: 'Calcium & Bone',
    description:
      'Calcitriol, Vitamin K2-7 and 60,000 IU Vitamin D3 formulations supporting mineral absorption and long-term bone strength.',
    icon: Bone,
    chipBg: 'bg-blockBlue/80',
  },
  {
    title: 'Pain Management',
    category: 'Pain Relief',
    description:
      'Clinically established Aceclofenac combinations for musculoskeletal pain, inflammation and muscle spasm comfort.',
    icon: ShieldPlus,
    chipBg: 'bg-blockLilac/85',
  },
  {
    title: 'Acidity Relief',
    category: 'Acidity',
    description:
      'Dual-release Pantoprazole and Rabeprazole with Domperidone capsules for sustained acid-reflux and gastric comfort.',
    icon: Flame,
    chipBg: 'bg-chipYellow/70',
  },
  {
    title: 'Anti-Infective Care',
    category: 'Antibiotics',
    description:
      'Broad-spectrum antibacterial combinations prescribed by physicians for susceptible bacterial infections.',
    icon: ShieldCheck,
    chipBg: 'bg-blockMint',
  },
  {
    title: 'Allergy Care',
    category: 'Allergy',
    description:
      'Once-daily Levocetirizine and Montelukast therapy formulated to assist in managing seasonal respiratory allergies.',
    icon: Wind,
    chipBg: 'bg-blockBlue/80',
  },
];

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const bestSellers = products.filter((p) => p.bestSeller);
  const waGeneralUrl = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I would like to connect regarding your pharmaceutical brands.`
  );
  const waFeedbackUrl = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I would like to share feedback about your products and service.`
  );

  const hasReviews = Array.isArray(reviews) && reviews.length > 0;
  const featuredReview = hasReviews ? reviews[0] : null;

  return (
    <PageTransition>
      <SeoHead
        title="Belief in Quality"
        description="Siddson™ Pharmaceuticals Pvt. Ltd. brings 13 quality-assured brands across weakness, anaemia, calcium & bone health, pain management, acidity and allergy care."
      />

      {/* A. HERO SECTION (WHITE BACKGROUND, 12-COLUMN SPLIT) */}
      <section className="bg-white pb-16 pt-10 md:pb-20 md:pt-14">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <Reveal className="lg:col-span-6">
              <span className="eyebrow-chip">Pharma Marketing Company</span>

              <h1
                className="mt-5 font-bold tracking-[-0.025em] text-navy-900"
                style={{ fontSize: 'clamp(1.85rem, 5vw, 4rem)', lineHeight: 1.12 }}
              >
                Quality Medicines You Can Believe In
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-bodyText">
                Siddson™ Pharmaceuticals Pvt. Ltd. offers 13 quality-assured pharmaceutical brands
                covering weakness, anaemia, calcium deficiency, pain management, acidity and
                allergy care.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <PillButton to="/products" variant="primary" size="lg">
                  Explore Products
                </PillButton>
                <PillButton
                  href={waGeneralUrl}
                  external
                  variant="secondary"
                  size="lg"
                  showArrow={false}
                >
                  Talk to Our Team
                </PillButton>
              </div>

              {/* Three Compact Clinical Trust Points */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-surfaceBorder pt-6 sm:grid-cols-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span className="text-sm font-semibold text-navy-900">Quality-Assured</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span className="text-sm font-semibold text-navy-900">13 Brands</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Headphones className="h-4 w-4 shrink-0 text-teal-600" aria-hidden="true" />
                  <span className="text-sm font-semibold text-navy-900">Customer Support</span>
                </div>
              </div>
            </Reveal>

            {/* Right Clinical Image Panel + Stat Cards */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <HeroScene />
            </Reveal>
          </div>

          {/* B. TWO FEATURE COLOUR BLOCKS DIRECTLY UNDER HERO */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Left Block: block-mint */}
            <Reveal>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-card bg-blockMint p-6 sm:p-8">
                <div className="relative z-10 max-w-md">
                  <h2 className="text-2xl font-bold text-navy-900">Explore Our Range</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                    Browse our {products.length} pharmaceutical &amp; skin care formulations with
                    clear pack details, therapeutic focus and direct WhatsApp enquiry.
                  </p>
                  <Link
                    to="/products"
                    className="group mt-5 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-teal-700"
                  >
                    <span>View Products</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Faint line-art medicine icon (navy at 15% opacity) */}
                <Pill
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-28 text-navy-900/[0.15]"
                />
              </div>
            </Reveal>

            {/* Right Block: block-blue */}
            <Reveal delay={0.08}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-card bg-blockBlue p-6 sm:p-8">
                <div className="relative z-10 max-w-md">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-navy-900">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h2 className="text-2xl font-bold text-navy-900">
                      Need to Reach Us Quickly?
                    </h2>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                    Speak directly with our team for pharmacy distribution, product details or
                    supply enquiries.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <a
                      href={siteConfig.phoneHref}
                      className="inline-flex min-h-[44px] items-center text-lg font-bold text-navy-900 underline decoration-navy-900/30 underline-offset-4 hover:decoration-navy-900"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    <a
                      href={waGeneralUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                      <span>WhatsApp</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>

                {/* Faint line-art phone icon (navy at 15% opacity) */}
                <Phone
                  aria-hidden="true"
                  strokeWidth={1.25}
                  className="pointer-events-none absolute -bottom-3 -right-3 h-28 w-28 text-navy-900/[0.15]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C. TRUST & COMPLIANCE STRIP (BG-WARM) */}
      <CertificationsMarquee />

      {/* D. FEATURED PRODUCTS / BEST SELLERS (BG-WHITE) */}
      <BestSellersCarousel
        items={bestSellers}
        onOpenDetails={(prod) => setSelectedProduct(prod)}
      />

      {/* E. WHY SIDDSON — STRUCTURED MOSAIC ON BG-WARM */}
      <section aria-labelledby="why-siddson-heading" className="section-padding bg-warm">
        <div className="site-container">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow-chip">Why Choose Siddson™</span>
              <h2
                id="why-siddson-heading"
                className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl"
              >
                A Professional Approach to Everyday Health Needs
              </h2>
              <p className="mt-3 text-base text-bodyText">
                Every brand in our portfolio is selected for clinical utility, third-party
                manufacturing consistency and dependable service to healthcare partners.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Editorial Company Image Card (Left 5 Columns) */}
            <Reveal className="lg:col-span-5">
              <div className="flex h-full flex-col overflow-hidden rounded-card border border-surfaceBorder bg-white">
                <div className="relative aspect-[5/4] w-full overflow-hidden bg-warm">
                  <img
                    src="/images/why-siddson-care.jpg"
                    alt="SIDDSON™ Pharmaceuticals Private Limited leadership in front of the company office in Belagavi"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-teal-600">
                      {siteConfig.tagline} · Since 2024
                    </p>
                    <h3 className="mt-1.5 text-lg font-bold text-navy-900">
                      {siteConfig.brandFullName}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-bodyText">
                      Committed to delivering reliable, quality-assured SHAKK™ formulations with
                      dependable support for doctors, chemists and patients.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-surfaceBorder pt-4 text-xs text-bodyText">
                    <span className="font-semibold text-navy-900">
                      Patient-Centered Care · 6 Therapeutic Areas
                    </span>
                    <Link
                      to="/about"
                      className="shrink-0 font-semibold text-teal-600 hover:text-navy-900"
                    >
                      Our Story →
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Mosaic Grid (7 Columns) */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              {/* Top Row: Lilac Stat Card + Blue Quality Card */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Reveal>
                  <div className="flex h-full flex-col justify-between rounded-card bg-blockLilac p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-navy-900/75">
                      Portfolio Scale
                    </p>
                    <p className="mt-4 text-4xl font-bold tracking-tight text-navy-900">
                      <CountUp to={13} suffix="+" /> Brands
                    </p>
                    <p className="mt-2 text-sm text-navy-900/80">
                      Formulations covering nutritional, bone, analgesic, gastric and allergy care.
                    </p>
                  </div>
                </Reveal>

                <Reveal delay={0.06}>
                  <div className="flex h-full flex-col justify-between rounded-card bg-blockBlue p-6">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-[0.06em] text-navy-900/75">
                        Commitment
                      </p>
                      <ShieldCheck className="h-5 w-5 text-navy-900" aria-hidden="true" />
                    </div>
                    <p className="mt-4 text-2xl font-bold leading-snug text-navy-900">
                      Quality at every step
                    </p>
                    <p className="mt-2 text-sm text-navy-900/80">
                      Vetted third-party manufacturing with batch-level consistency and packaging
                      checks.
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Middle Row: Mint USP Card */}
              <Reveal delay={0.1}>
                <div className="rounded-card bg-blockMint p-6">
                  <h3 className="text-xl font-bold text-navy-900">
                    Product efficacy and responsive customer service
                  </h3>
                  <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {siteConfig.uspPoints.map((point) => (
                      <li key={point.title} className="flex items-start gap-2 text-sm text-navy-900/85">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-teal-700"
                          aria-hidden="true"
                        />
                        <span className="font-medium">{point.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Bottom Row: Quote / Reviews Auto-Fill Card Slot */}
              <Reveal delay={0.14}>
                <div className="rounded-card border border-surfaceBorder bg-white p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-warm text-teal-600">
                        <Quote className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        {featuredReview ? (
                          <>
                            <p className="text-sm leading-relaxed text-navy-900">
                              “{featuredReview.quote}”
                            </p>
                            <p className="mt-2 text-xs font-semibold text-bodyText">
                              {featuredReview.author}
                              {featuredReview.role ? ` — ${featuredReview.role}` : ''}
                            </p>
                          </>
                        ) : (
                          <>
                            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-teal-600">
                              Quality Commitment
                            </p>
                            <p className="mt-1 text-sm leading-relaxed text-navy-900">
                              Our priority is delivering consistent product quality to patients and
                              dependable service to chemists and prescribing doctors. Verified
                              partner and patient reviews will appear here as they are received.
                            </p>
                            <a
                              href={waFeedbackUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-600 hover:text-navy-900"
                            >
                              <span>Share verified feedback via WhatsApp</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[3px]"
                                aria-hidden="true"
                              />
                            </a>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* F. WHAT WE SOLVE — 3-COLUMN STRUCTURED WHITE CARD GRID ON BG-WHITE */}
      <section aria-labelledby="what-we-solve-heading" className="section-padding bg-white">
        <div className="site-container">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow-chip">Therapeutic Areas</span>
              <h2
                id="what-we-solve-heading"
                className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl"
              >
                Explore Everyday Health and Clinical Offerings
              </h2>
              <p className="mt-3 text-base text-bodyText">
                Six everyday clinical focus areas addressed across our 13-brand pharmaceutical
                portfolio.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {THERAPEUTIC_OFFERINGS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.04}>
                  <div className="flex h-full flex-col rounded-card border border-surfaceBorder bg-white p-6 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-card">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-navy-900 ${item.chipBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    <h3 className="mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-bodyText">
                      {item.description}
                    </p>

                    <Link
                      to={`/products?category=${encodeURIComponent(item.category)}`}
                      className="group mt-5 inline-flex min-h-[44px] w-fit items-center gap-1.5 text-sm font-semibold text-teal-600 transition-colors hover:text-navy-900"
                    >
                      <span>Learn more</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* G. CLOSING CTA BAND (FLAT NAVY-900, NO DECORATIVE SHAPES) */}
      <section aria-labelledby="closing-cta-heading" className="bg-navy-900 py-20 text-white">
        <div className="site-container">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2
                  id="closing-cta-heading"
                  className="text-3xl font-bold text-white sm:text-4xl"
                >
                  Quality you can believe in
                </h2>
                <p className="mt-3 text-base text-white/75">
                  Contact Siddson™ Pharmaceuticals for product availability, composition details or
                  distribution enquiries.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <PillButton href={waGeneralUrl} external variant="white" size="lg" icon={WhatsAppIcon}>
                  WhatsApp Us
                </PillButton>
                <PillButton
                  href={siteConfig.phoneHref}
                  variant="outlineLight"
                  size="lg"
                  icon={Phone}
                  showArrow={false}
                >
                  Call {siteConfig.phoneDisplay}
                </PillButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </PageTransition>
  );
}
