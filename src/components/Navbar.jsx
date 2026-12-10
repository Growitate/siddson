import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import WhatsAppIcon from './WhatsAppIcon';
import { buildWhatsAppLink, siteConfig } from '../data/site';

/**
 * Clinical navigation bar:
 * Solid white background, 1px border on scroll, no frosted glass effect.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const waUrl = buildWhatsAppLink(
    `Hello ${siteConfig.brandDisplayName}, I would like to enquire about your pharmaceutical products.`
  );

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-white transition-colors duration-200 ${
          scrolled ? 'border-b border-surfaceBorder' : 'border-b border-transparent'
        }`}
      >
        <div className="site-container flex h-[84px] items-center justify-between gap-3 sm:h-[92px] sm:gap-4">
          <Link
            to="/"
            aria-label={`${siteConfig.brandFullName} — Home`}
            className="min-w-0 focus-visible:rounded-lg"
          >
            <BrandLogo variant="dark" />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden shrink-0 items-center gap-1 lg:flex">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-warm font-semibold text-navy-900'
                      : 'text-bodyText hover:bg-warm/70 hover:text-navy-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Navy Pill CTA */}
          <div className="hidden shrink-0 items-center lg:flex">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-navy-900 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
              <span>WhatsApp Us</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surfaceBorder bg-white text-navy-900 transition-colors hover:bg-warm lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-In Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            animate={prefersReduced ? { opacity: 1 } : { x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="fixed inset-0 z-[60] flex h-[100dvh] flex-col justify-between overflow-y-auto bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(1.25rem,env(safe-area-inset-top))] lg:hidden"
          >
            <div className="flex items-center justify-between gap-3 border-b border-surfaceBorder pb-4">
              <Link to="/" onClick={() => setMenuOpen(false)} className="min-w-0">
                <BrandLogo variant="dark" />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-surfaceBorder bg-white text-navy-900 hover:bg-warm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation Links" className="my-6 flex flex-col gap-2">
              {siteConfig.navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-[52px] items-center justify-between rounded-xl border px-4 py-3 text-lg font-semibold transition-colors ${
                      isActive
                        ? 'border-navy-900/15 bg-warm text-navy-900'
                        : 'border-transparent text-bodyText hover:bg-warm/60 hover:text-navy-900'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-teal-600" aria-hidden="true" />
                </NavLink>
              ))}
            </nav>

            <div className="space-y-3 border-t border-surfaceBorder pt-5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={siteConfig.phoneHref}
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-navy-900 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900"
              >
                <Phone className="h-4 w-4 text-teal-600" />
                <span>Call {siteConfig.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
