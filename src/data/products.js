/**
 * PRODUCT CATALOGUE — VERIFIED SIDDSON™ BRANDS
 * --------------------------------------------
 * Complete product portfolio for SIDDSON™ PHARMACEUTICALS PVT. LTD.
 *
 * Tint options (for product tile backgrounds): 'lilac' | 'peach' | 'sky' | 'mint'
 * Pack types (for vector pack visual): 'bottle' | 'strip' | 'syrup' | 'sachet'
 */

export const PRODUCT_CATEGORIES = [
  'All',
  'Weakness & Anaemia',
  'Calcium & Bone',
  'Pain Relief',
  'Acidity',
  'Antibiotics',
  'Allergy',
  'Skin Care',
];

export const products = [
  // 1. Calcium & Bone (Verified SHAKK™ Brand)
  {
    id: 'shakk-k27',
    name: 'SHAKK™-K27',
    dosageForm: 'Softgel Capsules',
    category: 'Calcium & Bone',
    categoryChip: 'Bone & Joint Care',
    composition:
      'Calcitriol, Calcium Carbonate, Zinc, Magnesium, Vitamin K2-7, Methylcobalamin & L-Methylfolate Softgel Capsules',
    shortDescription:
      'Comprehensive calcium, Vitamin K2-7, calcitriol, mineral and active B-vitamin softgel complex for bone and nerve support.',
    description:
      'Formulated with Calcitriol, Calcium Carbonate, Zinc, Magnesium, Vitamin K2-7, Methylcobalamin and L-Methylfolate in softgel capsules to support calcium absorption, bone mineralization, joint health and nutritional balance under medical guidance.',
    keyBenefit:
      'Supports bone mineralization, directed calcium utilization and micronutrient replenishment',
    packSize: '10 × 1 × 10 Softgel Capsules (Blister of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-k27.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'sky',
    bestSeller: true,
  },
  // 2. Weakness & Anaemia (Verified SHAKK™ Brand)
  {
    id: 'shakk-xt',
    name: 'SHAKK™-XT',
    dosageForm: 'Tablets',
    category: 'Weakness & Anaemia',
    categoryChip: 'Anaemia Support',
    composition:
      'Ferrous Ascorbate (eq. to Elemental Iron 100 mg) + Folic Acid I.P. 1.5 mg + Zinc Sulphate Monohydrate (eq. to Elemental Zinc 22.5 mg)',
    shortDescription:
      'Gentle elemental iron, folic acid and zinc tablet formulation to support healthy haemoglobin levels.',
    description:
      'Formulated to provide well-absorbed Ferrous Ascorbate alongside Folic Acid and elemental Zinc to help address nutritional iron deficiency, anaemia and daily fatigue when advised by a physician.',
    keyBenefit: 'Supports healthy haemoglobin synthesis and red blood cell formation',
    packSize: '10 × 10 Tablets (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-xt.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'peach',
    bestSeller: true,
  },
  // 3. Acidity (Verified SHAKK™ Brand)
  {
    id: 'shakk-pan',
    name: 'SHAKK™-PAN',
    dosageForm: 'Capsules I.P.',
    category: 'Acidity',
    categoryChip: 'Acidity Relief',
    composition: 'Pantoprazole Gastro Resistant & Domperidone Prolonged Release Capsules I.P.',
    shortDescription:
      'Dual-release Pantoprazole and Domperidone capsules for gastric acidity and reflux comfort.',
    description:
      'Gastro-resistant Pantoprazole paired with prolonged-release Domperidone capsules prescribed to help ease heartburn, acid reflux, nausea and upper-gastric discomfort.',
    keyBenefit: 'Sustained acid-control and prokinetic support for gastric comfort',
    packSize: '10 × 10 Capsules (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-pan.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'lilac',
    bestSeller: true,
  },
  // 4. Acidity (Verified SHAKK™ Brand)
  {
    id: 'shakk-rabo',
    name: 'SHAKK™-RABO',
    dosageForm: 'Capsules',
    category: 'Acidity',
    categoryChip: 'Gastric & Reflux Care',
    composition: 'Rabeprazole Sodium (EC) & Domperidone (SR) Capsules',
    shortDescription:
      'Enteric-coated Rabeprazole and sustained-release Domperidone capsules for fast acid relief.',
    description:
      'Combines enteric-coated Rabeprazole Sodium with sustained-release Domperidone to assist in managing hyperacidity, GERD and post-meal gastric discomfort under medical advice.',
    keyBenefit: 'Prompt and lasting relief from acid reflux and dyspepsia',
    packSize: '10 × 10 Capsules (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-rabo.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'mint',
    bestSeller: true,
  },
  // 5. Pain Relief (Verified SHAKK™ Brand)
  {
    id: 'shakk-p',
    name: 'SHAKK™-P',
    dosageForm: 'Tablets I.P.',
    category: 'Pain Relief',
    categoryChip: 'Pain Management',
    composition: 'Aceclofenac and Paracetamol Tablets I.P.',
    shortDescription:
      'Balanced Aceclofenac and Paracetamol analgesic combination for musculoskeletal pain and discomfort.',
    description:
      'Clinically established dual analgesic formulation used under medical supervision for managing joint aches, muscular strain, dental pain and everyday body discomfort.',
    keyBenefit: 'Targeted support for everyday muscular and joint discomfort',
    packSize: '10 × 10 Tablets (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-p.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'mint',
    bestSeller: true,
  },
  // 6. Pain Relief (Verified SHAKK™ Brand)
  {
    id: 'shakk-sp',
    name: 'SHAKK™-SP',
    dosageForm: 'Tablets',
    category: 'Pain Relief',
    categoryChip: 'Pain & Swelling',
    composition: 'Aceclofenac, Paracetamol & Serratiopeptidase Tablets',
    shortDescription:
      'Triple-action analgesic and anti-inflammatory tablet formulation for pain and swelling.',
    description:
      'Prescribed in orthopaedic and general practice to assist in managing localized swelling, sprains, post-injury inflammation and acute musculoskeletal pain.',
    keyBenefit: 'Supports comfort in swelling, inflammation and acute muscular pain',
    packSize: '10 × 10 Tablets (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-sp.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'sky',
    bestSeller: true,
  },
  // 7. Pain Relief (Verified SHAKK™ Brand)
  {
    id: 'shakk-mr',
    name: 'SHAKK™-MR',
    dosageForm: 'Tablets',
    category: 'Pain Relief',
    categoryChip: 'Muscle Comfort',
    composition: 'Aceclofenac, Chlorzoxazone & Paracetamol Tablets',
    shortDescription:
      'Muscle relaxant and dual analgesic combination for muscle stiffness, sprains and spasms.',
    description:
      'Helps ease muscle tightness, lower-back strain and spasm-related musculoskeletal discomfort when taken as advised by a registered medical practitioner.',
    keyBenefit: 'Aids relaxation of tense muscles and improves mobility comfort',
    packSize: '10 × 10 Tablets (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-mr.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'sky',
    bestSeller: true,
  },
  // 8. Calcium & Bone (Verified SHAKK™ Brand)
  {
    id: 'shakk-60k',
    name: 'SHAKK™-60K',
    dosageForm: 'Granules Sachet',
    category: 'Calcium & Bone',
    categoryChip: 'Vitamin D3 Support',
    composition: 'Cholecalciferol (Vitamin D3) Granules 60,000 IU Sachet',
    shortDescription:
      'High-strength Vitamin D3 60,000 IU oral granules sachet supporting calcium balance and bone health.',
    description:
      'Convenient single-dose 1 gm oral granules sachet formulated to help address Vitamin D3 deficiency and support dietary calcium absorption under physician guidance.',
    keyBenefit: 'Convenient 60,000 IU Vitamin D3 replenishment sachet',
    packSize: '1 gm Sachet',
    packType: 'sachet',
    image: '/images/prod-shakk-60k.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'peach',
    bestSeller: true,
  },
  // 9. Antibiotics (Verified SHAKK™ Brand)
  {
    id: 'shakk-cefo',
    name: 'SHAKK™-CEFO',
    dosageForm: 'Tablets',
    category: 'Antibiotics',
    categoryChip: 'Anti-Infective',
    composition: 'Cefixime & Ofloxacin Tablets',
    shortDescription:
      'Broad-spectrum dual antibiotic tablet combination for bacterial infections under medical supervision.',
    description:
      'Combines Cefixime and Ofloxacin in film-coated tablets prescribed by physicians for the management of susceptible bacterial infections. Use strictly as directed by a registered medical practitioner.',
    keyBenefit: 'Dual-action broad-spectrum antibacterial coverage on prescription',
    packSize: '10 × 10 Tablets (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-cefo.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'peach',
    bestSeller: true,
  },
  // 10. Allergy (Verified SHAKK™ Brand)
  {
    id: 'shakk-lm',
    name: 'SHAKK™-LM',
    dosageForm: 'Tablets I.P.',
    category: 'Allergy',
    categoryChip: 'Allergy Care',
    composition: 'Levocetirizine Hydrochloride & Montelukast Sodium Tablets I.P.',
    shortDescription:
      'Once-daily Levocetirizine Hydrochloride and Montelukast Sodium tablets for seasonal and respiratory allergy relief.',
    description:
      'Combines Levocetirizine Hydrochloride with Montelukast Sodium in tablets to help relieve sneezing, runny nose, nasal congestion and seasonal allergic symptoms as advised by a physician.',
    keyBenefit: 'Helps relieve sneezing, nasal congestion and allergic rhinitis symptoms',
    packSize: '10 × 1 × 10 Tablets (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-lm.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'lilac',
    bestSeller: true,
  },
  // 11. Weakness & Anaemia (Verified SHAKK™ Brand)
  {
    id: 'shakk-mv',
    name: 'SHAKK™-MV',
    dosageForm: 'Veg Capsules',
    category: 'Weakness & Anaemia',
    categoryChip: 'Multivitamin & Vitality',
    composition: 'Ginseng Extract with Multivitamins and Multiminerals Veg Capsules (Nutraceutical)',
    shortDescription:
      'Nutraceutical Ginseng extract, multivitamin and multimineral vegetarian capsules for daily stamina and immunity.',
    description:
      'Formulated with Ginseng Extract alongside essential multivitamins and multiminerals in vegetarian capsules to help combat general fatigue, support daily energy levels and bridge everyday nutritional gaps.',
    keyBenefit: 'Supports daily vitality, stamina and comprehensive micronutrient replenishment',
    packSize: '10 × 1 × 10 Capsules (Strip of 10)',
    packType: 'strip',
    image: '/images/prod-shakk-mv.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'mint',
    bestSeller: true,
  },
  // 12. Weakness & Anaemia (Verified SHAKK™ Brand)
  {
    id: 'shakk-mv-syrup',
    name: 'SHAKK™-MV Syrup',
    dosageForm: 'Syrup (Sugar Free)',
    category: 'Weakness & Anaemia',
    categoryChip: 'Multivitamin Syrup',
    composition: 'L-Lysine with Multivitamin & Multiminerals Syrup (Sugar Free, Mixed Fruit Flavour)',
    shortDescription:
      'Sugar-free mixed-fruit flavoured L-Lysine, multivitamin and multimineral syrup for appetite and recovery.',
    description:
      'Palatable sugar-free oral syrup enriched with L-Lysine, essential multivitamins and multiminerals to support appetite, nutritional recovery and everyday wellbeing across age groups.',
    keyBenefit: 'Convenient sugar-free liquid nutrition supporting appetite and energy',
    packSize: '200 ml Bottle (Mixed Fruit Flavour)',
    packType: 'syrup',
    image: '/images/prod-shakk-mv-syrup.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'peach',
    bestSeller: true,
  },
  // 13. Weakness & Anaemia (Verified SHAKK™ Brand)
  {
    id: 'shakk-pro',
    name: 'SHAKK™-PRO',
    dosageForm: 'Protein Powder',
    category: 'Weakness & Anaemia',
    categoryChip: 'Protein & Nutrition',
    composition:
      'Protein Supplement fortified with DHA, Vitamins, Minerals & Antioxidants (No Added Sugar)',
    shortDescription:
      'Chocolate-flavoured protein powder enriched with DHA, vitamins, minerals and antioxidants with no added sugar.',
    description:
      'High-quality chocolate-flavoured nutritional protein supplement fortified with DHA, essential vitamins, minerals and antioxidants with no added sugar to support strength, convalescence and daily protein intake.',
    keyBenefit: 'Supports muscle recovery, daily protein nutrition and antioxidant wellness',
    packSize: '200 gm Jar (Chocolate Flavour)',
    packType: 'bottle',
    image: '/images/prod-shakk-pro.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'sky',
    bestSeller: true,
  },
  // 14. Skin Care (Verified Brand)
  {
    id: 'bvd-cream',
    name: 'BVD™',
    dosageForm: 'Cream',
    category: 'Skin Care',
    categoryChip: 'Skin Whitening Cream',
    composition: 'Skin Brightening & Whitening Cream — Radiance Infusion',
    shortDescription:
      'Radiance infusion skin brightening and whitening cream formulated for smooth, glowing and even-toned skin.',
    description:
      'BVD™ Skin Brightening & Whitening Cream (Radiance Infusion) formulated to help brighten uneven skin tone, enhance natural radiance and leave skin soft, hydrated and smooth.',
    keyBenefit: 'Supports brighter, even-toned skin and everyday natural radiance',
    packSize: '50 ml Jar',
    packType: 'bottle',
    image: '/images/prod-bvd.jpg',
    imageFit: 'contain',
    price: null,
    tint: 'peach',
    bestSeller: true,
  },
];
