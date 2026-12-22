import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE } from '../data/siteContent';

export default function CtaBanner({
  title = 'Ready to take a calm, clear next step?',
  description = 'Share a brief enquiry for a consultation, developmental programme, therapy pathway, or school partnership. Our team will follow up with suitable next steps.',
  primaryLabel = 'Book a Consultation',
  primaryTo = '/book-consultation',
  secondaryLabel = 'WhatsApp Us',
  secondaryHref = SITE.whatsappHref,
}) {
  return (
    <section className="section" style={{ paddingTop: '2rem' }}>
      <div className="container">
        <div className="cta-banner">
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
          <div className="cta-banner-actions">
            <Link to={primaryTo} className="btn btn-orange">
              {primaryLabel} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <a
              href={secondaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              <MessageCircle size={17} aria-hidden="true" /> {secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
