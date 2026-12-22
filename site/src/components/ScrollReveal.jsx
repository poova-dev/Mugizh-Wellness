import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTOR = [
  '.section-header',
  '.split > div',
  '.card',
  '.approach-step',
  '.service-detail-card',
  '.expert-card',
  '.cta-banner',
  '.notice-box',
  '.media-card',
  '.policy-content h2',
  '.policy-content p',
  '.policy-content ul',
].join(', ');

export default function ScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targets = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    if (!targets.length) return undefined;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    // Assign subtle stagger within sibling groups (grids, timelines)
    targets.forEach((el) => {
      el.classList.add('reveal-on-scroll');
      const parent = el.parentElement;
      if (
        parent &&
        (parent.classList.contains('grid') || parent.classList.contains('approach-grid'))
      ) {
        const index = Array.from(parent.children).indexOf(el);
        const delay = Math.min(index, 4) * 75;
        el.style.setProperty('--reveal-delay', `${delay}ms`);
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px',
      }
    );

    targets.forEach((el) => {
      // Reveal elements already above or inside the initial viewport promptly
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
