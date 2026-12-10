/**
 * Central client & site configuration for SIDDSON PHARMACEUTICALS PVT. LTD.
 * Update contact numbers, social handles, mission/vision, and stats in this single file.
 */

export const siteConfig = {
  brandFullName: 'SIDDSON™ PHARMACEUTICALS PVT. LTD',
  brandShortName: 'Siddson™',
  brandDisplayName: 'Siddson™ Pharmaceuticals',
  tagline: 'Belief in Quality',
  contactPerson: 'Vishnu Bhajantri',

  // Contact channels
  phoneDisplay: '7026399336',
  phoneFormatted: '+91 70263 99336',
  phoneHref: 'tel:+917026399336',
  whatsappNumber: '917026399336',
  whatsappBaseUrl: 'https://wa.me/917026399336',

  instagramHandle: 'siddson_pharmaceuticals',
  instagramUrl: 'https://instagram.com/siddson_pharmaceuticals',

  // Brand narrative
  shortSummary:
    'A pharmaceutical marketing company partnering with quality-assured third-party manufacturers, offering 13 trusted brands for everyday health needs.',
  heroSubcopy:
    'Siddson™ Pharmaceuticals brings effective, quality-assured medicines for weakness, anaemia, calcium health, pain, acidity and allergy to patients across the country.',
  mission: 'To provide the best quality products to patients.',
  vision: 'To become the top pharma company in our country.',
  uspPoints: [
    {
      title: 'Proven product efficacy',
      description:
        'Thoughtfully selected formulations crafted to support reliable therapeutic outcomes across everyday clinical needs.',
    },
    {
      title: 'Responsive customer service',
      description:
        'Direct, dependable communication for chemists, doctors and patients whenever product or supply assistance is needed.',
    },
    {
      title: 'Quality at every step',
      description:
        'Manufactured through vetted third-party facilities with strict attention to batch consistency, stability and packaging.',
    },
  ],

  // Compliance & Legal
  medicalDisclaimer:
    'Medicines should be used only as advised by a registered medical practitioner.',
  productModalDisclaimer:
    'Use as directed by a registered medical practitioner. Information on this website is for educational and product-catalogue reference only and does not replace medical advice.',
  privacyLastUpdated: 'December 2026',

  // Navigation
  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    { label: 'About & Contact', to: '/about' },
  ],

  // Stats (editable placeholders where marked)
  stats: [
    {
      value: 13,
      suffix: '',
      label: 'Trusted Brands',
      detail: 'Curated pharmaceutical portfolio',
    },
    {
      value: 5,
      suffix: '',
      label: 'Therapeutic Areas',
      detail: 'Covering everyday clinical care',
    },
    {
      value: 100,
      suffix: '%',
      label: 'Batch-Focused Quality',
      detail: 'Vetted third-party manufacturing',
    },
    {
      value: 24,
      suffix: '/7',
      label: 'Pan-India Reach',
      detail: 'Placeholder — update with exact reach metric',
      isTextDisplay: true,
      displayText: 'Pan-India',
    },
  ],
};

/**
 * Helper to build a prefilled WhatsApp enquiry link.
 */
export function buildWhatsAppLink(message) {
  const encoded = encodeURIComponent(message);
  return `${siteConfig.whatsappBaseUrl}?text=${encoded}`;
}
