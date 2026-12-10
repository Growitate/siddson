import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const EASE_CLINICAL = [0.22, 1, 0.36, 1];

/**
 * Restrained scroll fade-up: 24px offset, 0.5s ease-out.
 */
export function Reveal({ children, delay = 0, className = '' }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.5, delay, ease: EASE_CLINICAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Viewport count-up number for clinical stat cards.
 */
export function CountUp({ to, suffix = '', duration = 1100, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? to : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setValue(to);
      return;
    }

    let start = null;
    let frameId;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };
    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [inView, to, duration, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}

/**
 * Compact clinical pill button:
 * Primary = navy-900 pill with white text & arrow nudging 3px on hover.
 * Secondary = white pill with 1px navy border.
 */
export function PillButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  icon: Icon,
  external = false,
  className = '',
  type = 'button',
  ...rest
}) {
  const baseStyles =
    'group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 focus-visible:ring-offset-2';

  const sizeStyles = {
    sm: 'min-h-[44px] px-4 py-2 text-sm',
    md: 'min-h-[44px] px-5 py-2.5 text-sm',
    lg: 'min-h-[46px] px-6 py-2.5 text-[0.9375rem]',
  };

  const variantStyles = {
    primary: 'bg-navy-900 text-white hover:bg-navy-800',
    secondary: 'border border-navy-900 bg-white text-navy-900 hover:bg-warm',
    white: 'bg-white text-navy-900 hover:bg-warm',
    outlineLight: 'border border-white/40 bg-transparent text-white hover:bg-white/10',
  };

  const combined = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {Icon && <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={combined} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={combined}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combined} {...rest}>
      {content}
    </button>
  );
}
