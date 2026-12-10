import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, ShieldAlert } from 'lucide-react';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink, siteConfig } from '../data/site';
import { PRODUCT_CATEGORIES, products } from '../data/products';

/**
 * Structured 4-column navy-900 footer with 1px white/12 dividers and compliance line.
 */
export default function Footer() {
  const categories = PRODUCT_CATEGORIES.filter((c) => c !== 'All');
  const waUrl = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I have an enquiry from your website.`
  );

  return (
    <footer className="border-t border-white/[0.12] bg-navy-900 text-white/80">
      <div className="site-container py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" showTagline size="lg" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {siteConfig.brandFullName} is a pharmaceutical marketing company partnering with
              third-party manufacturers to supply 13 brands across everyday therapeutic areas.
            </p>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.08em] text-chipYellow">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex min-h-[36px] items-center text-white/75 transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/products"
                  className="inline-flex min-h-[36px] items-center text-white/75 transition-colors hover:text-white"
                >
                  Products ({products.length} Brands)
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-flex min-h-[36px] items-center text-white/75 transition-colors hover:text-white"
                >
                  About &amp; Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="inline-flex min-h-[36px] items-center text-white/75 transition-colors hover:text-white"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Product Categories */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
              Therapeutic Categories
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat}>
                  <Link
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className="inline-flex min-h-[36px] items-center text-white/75 transition-colors hover:text-white"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.1em] text-white">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex min-h-[44px] items-center gap-3 text-white/80 transition-colors hover:text-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] text-teal-600 bg-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{siteConfig.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 text-white/80 transition-colors hover:text-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] bg-white text-[#25D366]">
                    <WhatsAppIcon className="h-4 w-4" />
                  </span>
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-3 text-white/80 transition-colors hover:text-white"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] text-teal-600 bg-white">
                    <Instagram className="h-4 w-4" />
                  </span>
                  <span className="break-all sm:break-words">@{siteConfig.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Compliance Row */}
        <div className="mt-12 border-t border-white/[0.12] pt-6">
          <div className="flex items-start gap-2.5 text-sm text-white/80">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-chipYellow" aria-hidden="true" />
            <p>{siteConfig.medicalDisclaimer}</p>
          </div>
        </div>

        {/* Copyright & Legal Row */}
        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/[0.12] pt-6 text-xs text-white/65 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {siteConfig.brandFullName}. All rights reserved.
          </p>
          <p>
            Built by{' '}
            <a
              href="https://growitate.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold uppercase tracking-[0.04em] text-white transition-colors hover:text-white/85 hover:underline underline-offset-4"
            >
              GROWITATE
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/about#privacy" className="transition-colors hover:text-white">
              Enquiry Data Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
