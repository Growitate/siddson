import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronRight, Phone, ShieldAlert } from 'lucide-react';
import SeoHead from '../components/SeoHead';
import PageTransition from '../components/PageTransition';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { PillButton, Reveal } from '../components/MotionPrimitives';
import { PRODUCT_CATEGORIES, products } from '../data/products';
import { buildWhatsAppLink, siteConfig } from '../data/site';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const validInitial = PRODUCT_CATEGORIES.includes(initialCategory) ? initialCategory : 'All';

  const [activeCategory, setActiveCategory] = useState(validInitial);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && PRODUCT_CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    } else if (!paramCat) {
      setActiveCategory('All');
    }
  }, [searchParams]);

  const handleSelectCategory = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return products;
    return products.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const waTeamUrl = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I am looking for product information and availability from your SHAKK™ pharmaceutical portfolio.`
  );

  return (
    <PageTransition>
      <SeoHead
        title={`Our Products — ${products.length} Pharmaceutical & Healthcare Brands`}
        description="Explore Siddson™ Pharmaceuticals' product portfolio across Weakness & Anaemia, Calcium & Bone, Pain Relief, Acidity, Antibiotics, Allergy, and Skin Care."
      />

      {/* Compact Header on bg-warm */}
      <section className="border-b border-surfaceBorder bg-warm py-14 md:py-16">
        <div className="site-container">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-bodyText"
          >
            <Link to="/" className="transition-colors hover:text-navy-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
            <span className="font-semibold text-navy-900" aria-current="page">
              Products
            </span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="eyebrow-chip">Our Products</span>
              <h1 className="mt-4 text-3xl font-bold text-navy-900 sm:text-5xl">
                Pharmaceutical Portfolio
              </h1>
              <p className="mt-3 text-base leading-relaxed text-bodyText">
                Our {products.length} brands covering weakness and anaemia, calcium and bone
                health, pain management, acidity relief, anti-infective care, allergy relief and
                skin care. Browse full details and enquire directly for current MRP.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-3 rounded-card border border-surfaceBorder bg-white px-4 py-3 text-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blockMint font-bold text-navy-900">
                {filteredProducts.length}
              </span>
              <div className="leading-tight">
                <p className="font-semibold text-navy-900">
                  {activeCategory === 'All' ? `All ${products.length} Brands` : activeCategory}
                </p>
                <p className="text-xs text-bodyText">SHAKK™ product catalogue</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Tabs */}
      <div className="sticky top-[84px] z-30 border-b border-surfaceBorder bg-white sm:top-[92px]">
        <div className="site-container py-3">
          <div
            role="tablist"
            aria-label="Filter products by therapeutic category"
            className="no-scrollbar flex items-center gap-2 overflow-x-auto"
          >
            {PRODUCT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === 'All'
                  ? products.length
                  : products.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? 'border-navy-900 bg-navy-900 text-white'
                      : 'border-surfaceBorder bg-white text-navy-900 hover:border-navy-900/40 hover:bg-warm'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[0.72rem] ${
                      isActive ? 'bg-white/15 text-white' : 'bg-warm text-bodyText'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section aria-label="Product catalogue" className="section-padding bg-white">
        <div className="site-container">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                showDetailsLink
                onOpenDetails={(prod) => setSelectedProduct(prod)}
              />
            ))}
          </div>

          {/* Medical & Catalogue Advisory */}
          <Reveal>
            <div className="mt-12 flex items-start gap-3 rounded-card border border-surfaceBorder bg-warm p-6 text-sm leading-relaxed text-bodyText">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-navy-900">Medical Advisory</p>
                <p className="mt-1">
                  {siteConfig.medicalDisclaimer} Information on this page is intended for
                  catalogue reference for doctors, chemists and patients. Suitability and dosage
                  must be determined by a qualified medical practitioner.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Direct Support Band */}
          <Reveal delay={0.06}>
            <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-card bg-blockMint p-6 sm:p-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h2 className="text-2xl font-bold text-navy-900">
                  Cannot find the formulation you need?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-900/80 sm:text-base">
                  Contact our team directly for pack availability, distributor contacts or trade
                  enquiries.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <PillButton
                  href={siteConfig.phoneHref}
                  variant="secondary"
                  icon={Phone}
                  showArrow={false}
                >
                  Call {siteConfig.phoneDisplay}
                </PillButton>
                <PillButton href={waTeamUrl} external variant="primary" icon={WhatsAppIcon}>
                  WhatsApp Us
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
