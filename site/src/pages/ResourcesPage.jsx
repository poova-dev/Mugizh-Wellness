import React, { useState } from 'react';
import { ArrowRight, BookOpen, MessageCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { SITE, RESOURCES } from '../data/siteContent';

export default function ResourcesPage() {
  const [activeResource, setActiveResource] = useState(null);

  return (
    <>
      <PageHero
        eyebrow="Resources & Community"
        eyebrowVariant="orange"
        title={`${SITE.communityName} — under MUGIZH`}
        description="A warm parent learning and engagement community making practical parenting tips, discussions, developmental home activities, books, toys, videos and family ideas accessible."
        breadcrumbs={[{ label: 'Resources & Community' }]}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <MessageCircle size={17} aria-hidden="true" /> Join Community Enquiries
          </a>
          <Link to="/book-consultation?type=general-enquiry" className="btn btn-outline">
            Ask About Upcoming Sessions
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="service-detail-card" style={{ background: 'var(--color-forest-soft)', borderColor: '#c4ddd6' }}>
            <div className="split" style={{ alignItems: 'center' }}>
              <div>
                <span className="eyebrow">Community Identity</span>
                <h2>What you’ll find in {SITE.communityName}</h2>
                <p style={{ marginBottom: '0.9rem' }}>
                  <strong>MUGIZH</strong> is the umbrella organisation;{' '}
                  <strong>{SITE.communityName}</strong> remains our dedicated parent learning and
                  engagement community.
                </p>
                <ul className="chip-list" style={{ marginBottom: 0 }}>
                  {[
                    'Practical parenting tips',
                    'Planned discussions',
                    'Developmental home activities',
                    'Books, toys & videos',
                    'Simple family ideas',
                  ].map((item) => (
                    <li key={item} className="chip" style={{ background: '#fff' }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card" style={{ boxShadow: 'none' }}>
                <div className="icon-badge icon-orange">
                  <BookOpen size={22} aria-hidden="true" />
                </div>
                <h3>Upcoming Community Sessions</h3>
                <p style={{ fontSize: '0.92rem' }}>
                  Community session dates and the official community join link will be published here
                  once confirmed. In the meantime, feel free to enquire via WhatsApp.
                </p>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow"
                >
                  Request community details <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-purple">Launch Resources</span>
            <h2>Starter articles &amp; practical guides</h2>
            <p>
              Built as an editable template so MUGIZH can grow a rich English and future Tamil
              resource library in Phase 2.
            </p>
          </div>
          <div className="grid grid-3">
            {RESOURCES.map((res) => (
              <article key={res.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                  <span className={`eyebrow ${res.accent !== 'green' ? `eyebrow-${res.accent}` : ''}`} style={{ marginBottom: 0 }}>
                    {res.category}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: '#52625e' }}>{res.readTime}</span>
                </div>
                <h3>{res.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{res.summary}</p>
                <button
                  type="button"
                  onClick={() => setActiveResource(res)}
                  className="link-arrow"
                  style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', fontFamily: 'inherit' }}
                >
                  Read article <ArrowRight size={15} aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeResource && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resource-modal-title"
          onClick={() => setActiveResource(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              aria-label="Close article"
              onClick={() => setActiveResource(null)}
            >
              <X size={18} />
            </button>
            <span
              className={`eyebrow ${activeResource.accent !== 'green' ? `eyebrow-${activeResource.accent}` : ''}`}
            >
              {activeResource.category} · {activeResource.readTime}
            </span>
            <h2 id="resource-modal-title" style={{ marginBottom: '1rem' }}>
              {activeResource.title}
            </h2>
            {activeResource.body.map((para, idx) => (
              <p key={idx} style={{ fontSize: '0.96rem' }}>
                {para}
              </p>
            ))}
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Link
                to="/book-consultation"
                className="btn btn-primary btn-sm"
                onClick={() => setActiveResource(null)}
              >
                Book a Consultation
              </Link>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => setActiveResource(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <CtaBanner />
    </>
  );
}
