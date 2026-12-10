import { useEffect } from 'react';
import { siteConfig } from '../data/site';

/**
 * Lightweight per-route SEO head updater (title, description, Open Graph).
 */
export default function SeoHead({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${siteConfig.brandDisplayName}`
      : `${siteConfig.brandDisplayName} — ${siteConfig.tagline}`;
    document.title = fullTitle;

    const setMeta = (selector, attr, value) => {
      if (!value) return;
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);
  }, [title, description]);

  return null;
}
