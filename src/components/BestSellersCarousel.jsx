import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { Reveal } from './MotionPrimitives';

/**
 * Structured product carousel:
 * 3 visible cards on desktop, 2 on tablet, ~1.1 snap-scroll on mobile.
 * Keyboard-navigable via Left/Right arrows and accessible buttons.
 */
export default function BestSellersCarousel({ items, onOpenDetails }) {
  const scrollerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollButtons();
    const el = scrollerRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollButtons, { passive: true });
    window.addEventListener('resize', updateScrollButtons);
    return () => {
      el.removeEventListener('scroll', updateScrollButtons);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [updateScrollButtons]);

  const scrollByCard = (direction) => {
    const el = scrollerRef.current;
    if (!el) return;
    const cardWidth = el.firstElementChild?.getBoundingClientRect().width || 360;
    const gap = 24;
    el.scrollBy({
      left: direction * (cardWidth + gap),
      behavior: 'smooth',
    });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByCard(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByCard(-1);
    }
  };

  return (
    <section aria-labelledby="best-sellers-heading" className="section-padding bg-white">
      <div className="site-container">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow-chip">Our Products</span>
              <h2
                id="best-sellers-heading"
                className="mt-4 text-3xl font-bold text-navy-900 sm:text-4xl"
              >
                Featured Pharmaceutical Brands
              </h2>
              <p className="mt-2 max-w-xl text-base text-bodyText">
                Quality-assured SHAKK™ formulations prescribed for everyday clinical care.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                disabled={!canScrollLeft}
                aria-label="Previous featured products"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surfaceBorder bg-white text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                disabled={!canScrollRight}
                aria-label="Next featured products"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surfaceBorder bg-white text-navy-900 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <div
          ref={scrollerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          aria-label="Featured pharmaceutical products carousel. Use left and right arrow keys to browse."
          className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 pt-1 focus-visible:rounded-card sm:mx-0 sm:gap-6 sm:px-0"
        >
          {items.map((product) => (
            <div
              key={product.id}
              className="w-[85%] shrink-0 snap-start sm:w-[48%] lg:w-[calc((100%-48px)/3)]"
            >
              <ProductCard
                product={product}
                onOpenDetails={onOpenDetails}
                showDetailsLink
              />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link
            to="/products"
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-navy-900 transition-colors hover:text-teal-600"
          >
            <span>View all {items.length} products</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-[3px]"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
