import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function PageMeta({ title, description }) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title ? `${title} — SHUGO` : 'SHUGO — Autonomous Blue Team Multi-Agent SOC';
    document.title = fullTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);

      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', fullTitle);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute('content', description);
    }

    if (typeof window !== 'undefined' && window.location?.origin) {
      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${window.location.origin}${pathname}`);
    }
  }, [title, description, pathname]);

  return null;
}
