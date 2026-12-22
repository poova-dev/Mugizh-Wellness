import React, { useEffect, useState } from 'react';
import { SITE } from '../data/siteContent';

export default function Preloader() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const minDisplayMs = prefersReduced ? 150 : 1050;
    const maxDisplayMs = 2200;
    const startedAt = Date.now();
    let exitTimer;
    let removeTimer;
    let closed = false;

    const closePreloader = () => {
      if (closed) return;
      closed = true;
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, minDisplayMs - elapsed);

      exitTimer = window.setTimeout(() => {
        setExiting(true);
        removeTimer = window.setTimeout(() => setDone(true), 520);
      }, remaining);
    };

    if (document.readyState === 'complete') {
      closePreloader();
    } else {
      window.addEventListener('load', closePreloader, { once: true });
    }

    const safetyTimer = window.setTimeout(closePreloader, maxDisplayMs);

    return () => {
      window.removeEventListener('load', closePreloader);
      window.clearTimeout(safetyTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`preloader${exiting ? ' preloader-exit' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading MUGIZH"
    >
      <div className="preloader-inner">
        <img
          src="/assets/mugizh-logo.png"
          alt="MUGIZH — Child & Family Development"
          className="preloader-logo"
        />
        <div className="preloader-track" aria-hidden="true">
          <div className="preloader-bar" />
        </div>
        <span className="preloader-caption">
          <span className="tamil">{SITE.brandTamil}</span> · {SITE.tagline}
        </span>
      </div>
    </div>
  );
}
