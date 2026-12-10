import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Compass,
  ExternalLink,
  Factory,
  HeartHandshake,
  Instagram,
  Phone,
  Send,
  ShieldCheck,
  Target,
  User,
  UserCheck,
} from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageTransition from '../components/PageTransition';
import { CountUp, PillButton, Reveal } from '../components/MotionPrimitives';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { buildWhatsAppLink, siteConfig } from '../data/site';
import { TEAM_DEPARTMENTS, teamMembers } from '../data/team';

const APPROACH_STEPS = [
  {
    step: '01',
    title: 'Quality-Assured Manufacturing',
    description:
      'We partner with vetted third-party pharmaceutical manufacturers that follow disciplined hygiene, testing and packaging standards for every batch.',
    icon: Factory,
  },
  {
    step: '02',
    title: 'Rigorous Efficacy Focus',
    description:
      'Each formulation across our 13 brands is selected with clinical relevance, bioavailability and formulation stability in mind.',
    icon: ShieldCheck,
  },
  {
    step: '03',
    title: 'Responsive Customer Service',
    description:
      'We maintain direct, dependable communication with chemists, distributors, doctors and patients for timely support.',
    icon: HeartHandshake,
  },
];

function TeamDirectorySection() {
  const [department, setDepartment] = useState('All');

  const filtered = useMemo(() => {
    if (department === 'All') return teamMembers;
    return teamMembers.filter((m) => m.department === department);
  }, [department]);

  // Hide completely when the client has not supplied team entries
  if (!Array.isArray(teamMembers) || teamMembers.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="team-heading" className="section-padding bg-white">
      <div className="site-container">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="eyebrow-chip">Leadership &amp; Team</span>
            <h2 id="team-heading" className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl">
              Meet Our Leadership
            </h2>
          </div>

          <div role="tablist" aria-label="Filter team by department" className="flex flex-wrap gap-2">
            {TEAM_DEPARTMENTS.map((dept) => {
              const active = department === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDepartment(dept)}
                  className={`min-h-[44px] rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-surfaceBorder bg-white text-navy-900 hover:bg-warm'
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((member) => (
            <div
              key={member.id}
              className="flex flex-col rounded-card border border-surfaceBorder bg-white p-6"
            >
              <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-surfaceBorder bg-warm">
                {member.photoUrl ? (
                  <img
                    src={member.photoUrl}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-bodyText">
                    <User className="h-10 w-10 text-navy-900/35" aria-hidden="true" />
                    <span className="mt-2 text-xs font-medium">Portrait slot</span>
                  </div>
                )}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.06em] text-teal-600">
                {member.department}
              </p>
              <h3 className="mt-1 text-lg font-bold text-navy-900">{member.name}</h3>
              <p className="text-sm font-medium text-bodyText">{member.role}</p>
              {member.bio && (
                <p className="mt-2 text-sm leading-relaxed text-bodyText">{member.bio}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutContact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submittedUrl, setSubmittedUrl] = useState('');

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!values.message.trim() || values.message.trim().length < 6) {
      nextErrors.message = 'Please enter a brief description of your enquiry.';
    }
    return nextErrors;
  };

  const handleFieldChange = (field) => (e) => {
    const nextVal = e.target.value;
    setForm((prev) => ({ ...prev, [field]: nextVal }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const composedText = [
      `Hello ${siteConfig.brandDisplayName},`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Enquiry: ${form.message.trim()}`,
    ].join('\n');

    const waUrl = buildWhatsAppLink(composedText);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const resetForm = () => {
    setForm({ name: '', phone: '', message: '' });
    setErrors({});
    setSubmittedUrl('');
  };

  const waDirectUrl = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I would like to speak with your team.`
  );

  const inputBaseClass = (hasError) =>
    `h-12 w-full appearance-none rounded-xl border bg-white px-4 text-base text-navy-900 placeholder:text-bodyText/60 transition-colors focus:outline-none focus:ring-2 ${
      hasError
        ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
        : 'border-surfaceBorder hover:border-navy-900/40 focus:border-navy-900 focus:ring-navy-900/15'
    }`;

  return (
    <PageTransition>
      <SeoHead
        title="About & Contact"
        description="Learn about SIDDSON™ PHARMACEUTICALS PVT. LTD, our mission and vision, quality-assured third-party manufacturing approach, and connect directly on WhatsApp or phone."
      />

      {/* A. ABOUT HERO (BG-WHITE, 12-COLUMN SPLIT) */}
      <section className="bg-white py-14 md:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-6">
              <span className="eyebrow-chip">About Siddson™</span>
              <h1
                className="mt-4 font-bold text-navy-900"
                style={{ fontSize: 'clamp(1.75rem, 4.4vw, 3.4rem)', lineHeight: 1.13 }}
              >
                A Pharmaceutical Company Built on Belief in Quality
              </h1>

              <p className="mt-5 text-base leading-relaxed text-bodyText">
                <strong className="font-semibold text-navy-900">
                  {siteConfig.brandFullName}
                </strong>{' '}
                is a pharmaceutical marketing company committed to making reliable, quality-assured
                medicines accessible for everyday health needs since 2024. Working with vetted
                third-party manufacturers, we offer a focused portfolio of{' '}
                <strong className="font-semibold text-navy-900">13 brands</strong>.
              </p>

              <p className="mt-4 text-base leading-relaxed text-bodyText">
                Our products support clinicians, chemists and patients across weakness, anaemia,
                calcium deficiency, pain management, acidity and allergy care, backed by product
                efficacy and responsive customer service.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <PillButton to="/products" variant="primary">
                  Explore Our 13 Brands
                </PillButton>
                <PillButton href="#contact" variant="secondary" showArrow={false}>
                  Contact Our Team
                </PillButton>
              </div>
            </Reveal>

            {/* Right Clean Rounded-16px Product Portfolio Photograph */}
            <Reveal delay={0.08} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-card border border-surfaceBorder bg-warm">
                <img
                  src="/images/hero-products.jpg"
                  alt="Siddson™ Pharmaceuticals range of matte-white medicine bottles and capsules arranged cleanly"
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center"
                />
                <div className="flex items-center gap-3.5 border-t border-surfaceBorder bg-white px-5 py-4 text-xs font-medium text-bodyText">
                  <img
                    src="/images/siddson-logo.png"
                    alt="SIDDSON™ Pharmaceuticals official logo"
                    decoding="async"
                    className="h-12 w-12 shrink-0 rounded-full object-contain sm:h-14 sm:w-14"
                  />
                  <div>
                    <span className="font-semibold text-navy-900">13 Trusted Brands:</span>{' '}
                    Third-party manufactured formulations aligned to pharmaceutical quality
                    standards.
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* B. MISSION & VISION — TWO FLAT COLOUR-BLOCK CARDS ON BG-WARM */}
      <section aria-labelledby="mission-vision-heading" className="section-padding bg-warm">
        <div className="site-container">
          <Reveal>
            <div className="max-w-xl">
              <span className="eyebrow-chip">Mission &amp; Vision</span>
              <h2
                id="mission-vision-heading"
                className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl"
              >
                Guided by Patient-First Standards
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Mission Card (block-mint) */}
            <Reveal>
              <div className="flex h-full flex-col justify-between rounded-card bg-blockMint p-6 sm:p-8">
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy-900">
                    <Target className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.08em] text-navy-900/75">
                    Our Mission
                  </p>
                  <h3 className="mt-2 text-2xl font-bold leading-snug text-navy-900 sm:text-[1.75rem]">
                    {siteConfig.mission}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                  From selecting manufacturing partners to supporting retail chemists, every step
                  prioritizes formulation consistency and patient safety.
                </p>
              </div>
            </Reveal>

            {/* Vision Card (block-blue) */}
            <Reveal delay={0.08}>
              <div className="flex h-full flex-col justify-between rounded-card bg-blockBlue p-6 sm:p-8">
                <div>
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-navy-900">
                    <Compass className="h-5 w-5 text-teal-600" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.08em] text-navy-900/75">
                    Our Vision
                  </p>
                  <h3 className="mt-2 text-2xl font-bold leading-snug text-navy-900 sm:text-[1.75rem]">
                    {siteConfig.vision}
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                  Building long-term trust with doctors, pharmacies and patients through ethical
                  pharmaceutical marketing across India.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* C. OUR APPROACH — THREE NUMBERED CARDS WITH STATIC THIN CONNECTING LINE */}
      <section aria-labelledby="approach-heading" className="section-padding bg-white">
        <div className="site-container">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow-chip">Our Approach</span>
              <h2
                id="approach-heading"
                className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl"
              >
                How We Uphold Pharmaceutical Quality
              </h2>
              <p className="mt-3 text-base text-bodyText">
                Three operational pillars supporting every brand marketed by Siddson™
                Pharmaceuticals.
              </p>
            </div>
          </Reveal>

          <div className="relative mt-12">
            {/* Static 1px horizontal connecting line (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 right-10 top-11 hidden border-t border-surfaceBorder lg:block"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              {APPROACH_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.step} delay={idx * 0.06}>
                    <div className="relative flex h-full flex-col rounded-card border border-surfaceBorder bg-white p-6 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-card">
                      <div className="flex items-center justify-between">
                        <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-2xl font-bold text-navy-900/20">{item.step}</span>
                      </div>
                      <h3 className="mt-5 text-lg font-bold text-navy-900">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-bodyText">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* D. STATS BAND — LILAC, MINT AND BLUE STAT CARDS ON BG-WARM */}
      <section aria-label="Company highlights" className="section-padding bg-warm">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal>
              <div className="rounded-card bg-blockLilac p-6 sm:p-8">
                <p className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
                  <CountUp to={13} />
                </p>
                <p className="mt-2 text-sm font-bold text-navy-900">Trusted Brands</p>
                <p className="mt-1 text-sm text-navy-900/75">
                  Curated everyday pharmaceutical portfolio
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-card bg-blockMint p-6 sm:p-8">
                <p className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
                  <CountUp to={5} />
                </p>
                <p className="mt-2 text-sm font-bold text-navy-900">Therapeutic Areas</p>
                <p className="mt-1 text-sm text-navy-900/75">
                  Weakness, anaemia, bone, pain, acidity and allergy
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-card bg-blockBlue p-6 sm:p-8">
                <p className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl">
                  Pan-India
                </p>
                <p className="mt-2 text-sm font-bold text-navy-900">Growing Reach</p>
                <p className="mt-1 text-sm text-navy-900/75">
                  Editable milestone configured in src/data/site.js
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OPTIONAL LEADERSHIP / TEAM SECTION (AUTO-HIDDEN WHEN teamMembers IS EMPTY) */}
      <TeamDirectorySection />

      {/* E. CONTACT SECTION (BG-WHITE, TWO COLUMNS) */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="section-padding scroll-mt-24 bg-white sm:scroll-mt-28"
      >
        <div className="site-container">
          <Reveal>
            <div className="max-w-2xl">
              <span className="eyebrow-chip">Contact Us</span>
              <h2
                id="contact-heading"
                className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl"
              >
                Connect Directly With Our Team
              </h2>
              <p className="mt-3 text-base text-bodyText">
                Reach out for product information, chemist supply enquiries or trade inquiries.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Column: Structured White Contact Info Cards */}
            <Reveal className="flex flex-col gap-4 lg:col-span-5">
              <a
                href={siteConfig.phoneHref}
                className="flex items-center gap-4 rounded-card border border-surfaceBorder bg-white p-6 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-card"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blockMint text-navy-900">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-teal-600">
                    Phone &amp; WhatsApp
                  </p>
                  <p className="mt-0.5 text-xl font-bold text-navy-900">
                    {siteConfig.phoneDisplay}
                  </p>
                  <p className="text-xs text-bodyText">Direct telephone and WhatsApp line</p>
                </div>
              </a>

              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 rounded-card border border-surfaceBorder bg-white p-6 transition-all duration-200 hover:-translate-y-[3px] hover:shadow-card"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blockBlue text-navy-900">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-teal-600">
                      Instagram
                    </p>
                    <p className="mt-0.5 break-all text-base font-bold text-navy-900 sm:break-words">
                      @{siteConfig.instagramHandle}
                    </p>
                    <p className="text-xs text-bodyText">Official brand profile</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-bodyText" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-4 rounded-card border border-surfaceBorder bg-white p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blockLilac text-navy-900">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-teal-600">
                    Primary Contact
                  </p>
                  <p className="mt-0.5 text-base font-bold text-navy-900">
                    {siteConfig.contactPerson}
                  </p>
                  <p className="text-xs text-bodyText">{siteConfig.brandFullName}</p>
                </div>
              </div>

              <div className="rounded-card bg-navy-900 p-6 text-white">
                <p className="text-base font-bold">Direct WhatsApp Enquiry</p>
                <p className="mt-1.5 text-sm text-white/75">
                  Message our team directly for product catalogue details or pharmacy enquiries.
                </p>
                <div className="mt-4">
                  <PillButton
                    href={waDirectUrl}
                    external
                    variant="white"
                    icon={WhatsAppIcon}
                    className="w-full"
                  >
                    WhatsApp Us
                  </PillButton>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Standard Top-Aligned Label Enquiry Form */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <div className="h-full rounded-card border border-surfaceBorder bg-white p-6 sm:p-8">
                {submittedUrl ? (
                  <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blockMint text-navy-900">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-2xl font-bold text-navy-900">
                      WhatsApp Enquiry Prepared
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-bodyText">
                      Your message for{' '}
                      <strong className="text-navy-900">{siteConfig.brandDisplayName}</strong> has
                      been prepared and opened in WhatsApp. If a new tab did not open, use the
                      button below.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                      <PillButton
                        href={submittedUrl}
                        external
                        variant="primary"
                        icon={WhatsAppIcon}
                      >
                        Open Prefilled WhatsApp
                      </PillButton>
                      <PillButton
                        type="button"
                        onClick={resetForm}
                        variant="secondary"
                        showArrow={false}
                      >
                        Send Another Enquiry
                      </PillButton>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <h3 className="text-xl font-bold text-navy-900">Send an Enquiry</h3>
                      <p className="mt-1 text-sm text-bodyText">
                        Submitting prepares a prefilled WhatsApp message directly to our team. No
                        form data is stored on a server.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="mb-1.5 block text-sm font-semibold text-navy-900"
                      >
                        Full Name
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Enter your full name"
                        value={form.name}
                        onChange={handleFieldChange('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        className={inputBaseClass(Boolean(errors.name))}
                      />
                      {errors.name && (
                        <p
                          id="enquiry-name-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-1.5 block text-sm font-semibold text-navy-900"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="10-digit mobile number"
                        value={form.phone}
                        onChange={handleFieldChange('phone')}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        className={inputBaseClass(Boolean(errors.phone))}
                      />
                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-message"
                        className="mb-1.5 block text-sm font-semibold text-navy-900"
                      >
                        Message
                      </label>
                      <textarea
                        id="enquiry-message"
                        name="message"
                        rows={4}
                        placeholder="Share the product name or details of your enquiry"
                        value={form.message}
                        onChange={handleFieldChange('message')}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'enquiry-message-error' : undefined}
                        className={`w-full appearance-none resize-none rounded-xl border bg-white p-4 text-base text-navy-900 placeholder:text-bodyText/60 transition-colors focus:outline-none focus:ring-2 ${
                          errors.message
                            ? 'border-red-600 focus:border-red-600 focus:ring-red-600/20'
                            : 'border-surfaceBorder hover:border-navy-900/40 focus:border-navy-900 focus:ring-navy-900/15'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="enquiry-message-error"
                          role="alert"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <div className="pt-1">
                      <PillButton type="submit" variant="primary" size="lg" icon={Send}>
                        Send Enquiry via WhatsApp
                      </PillButton>
                    </div>

                    <p className="text-xs leading-relaxed text-bodyText">
                      By submitting this enquiry, you acknowledge our{' '}
                      <Link
                        to="/privacy-policy"
                        className="font-semibold text-navy-900 underline underline-offset-2 hover:text-teal-600"
                      >
                        Privacy Policy
                      </Link>
                      . We do not sell or distribute your contact information.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* F. PRIVACY POLICY SECTION (#privacy ON BG-WARM) */}
      <section
        id="privacy"
        aria-labelledby="privacy-section-heading"
        className="section-padding scroll-mt-24 bg-warm sm:scroll-mt-28"
      >
        <div className="site-container max-w-4xl">
          <Reveal>
            <div className="rounded-card border border-surfaceBorder bg-white p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-surfaceBorder pb-5">
                <div>
                  <span className="eyebrow-chip">Legal Notice</span>
                  <h2
                    id="privacy-section-heading"
                    className="mt-3 text-2xl font-bold text-navy-900 sm:text-3xl"
                  >
                    Privacy Policy
                  </h2>
                </div>
                <span className="rounded-full bg-warm px-3.5 py-1 text-xs font-semibold text-navy-900">
                  Last Updated: {siteConfig.privacyLastUpdated}
                </span>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-bodyText sm:text-base">
                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    1. Information Collected
                  </h3>
                  <p className="mt-1">
                    This is a static brochure website without user accounts, advertising trackers
                    or server databases. The only personal information collected is what you
                    voluntarily enter in the enquiry form — your{' '}
                    <strong className="text-navy-900">name, phone number and message</strong> — to
                    compose a WhatsApp enquiry to {siteConfig.brandFullName}.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    2. Use of Information
                  </h3>
                  <p className="mt-1">
                    Details shared via WhatsApp or telephone are used solely to respond to product,
                    distribution or customer service enquiries.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    3. No Sale of Personal Data
                  </h3>
                  <p className="mt-1">
                    We do not sell, rent or share your personal contact information with third-party
                    marketers.
                  </p>
                </div>

                <div>
                  <h3 className="text-base font-bold text-navy-900">
                    4. Data Removal Requests
                  </h3>
                  <p className="mt-1">
                    To request deletion of your contact details or enquiry history, contact{' '}
                    {siteConfig.contactPerson} at{' '}
                    <a
                      href={siteConfig.phoneHref}
                      className="font-semibold text-navy-900 underline underline-offset-2 hover:text-teal-600"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-surfaceBorder pt-5 text-sm">
                <Link
                  to="/privacy-policy"
                  className="font-semibold text-teal-600 hover:text-navy-900"
                >
                  Open standalone Privacy Policy page →
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
