import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import CtaBanner from '../components/CtaBanner';
import { SERVICES } from '../data/siteContent';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        eyebrowVariant="orange"
        title="Six distinct, easy-to-understand service areas"
        description="Whether you are a parent seeking everyday strategies, a family exploring child development support, an individual planning next steps, or a school building a stronger ecosystem — start here."
        breadcrumbs={[{ label: 'Our Services' }]}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link to="/book-consultation" className="btn btn-primary">
            Book a Consultation <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/child-development-therapy" className="btn btn-outline">
            Child Development &amp; Therapy
          </Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: '1.75rem' }}>
          {SERVICES.map((service) => (
            <article key={service.id} id={service.id} className="service-detail-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.85rem' }}>
                <div className={`icon-badge icon-${service.accent}`} style={{ marginBottom: 0 }}>
                  <Icon name={service.icon} />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.55rem', marginBottom: '0.15rem' }}>{service.title}</h2>
                </div>
              </div>
              <p style={{ maxWidth: '760px', fontSize: '1rem' }}>{service.short}</p>

              <ul className="chip-list">
                {service.examples.map((ex) => (
                  <li key={ex} className="chip">
                    {ex}
                  </li>
                ))}
              </ul>

              <div className="service-detail-grid">
                <div className="service-meta-box">
                  <span>Who is it for?</span>
                  <p>{service.audience}</p>
                </div>
                <div className="service-meta-box">
                  <span>What needs can it address?</span>
                  <p>{service.needs}</p>
                </div>
                <div className="service-meta-box">
                  <span>How is support delivered?</span>
                  <p>{service.delivery}</p>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
                <Link to={service.ctaTo} className="btn btn-primary btn-sm">
                  {service.ctaLabel} <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <span style={{ fontSize: '0.84rem', color: '#52625e' }}>
                  Next step: Share a brief enquiry — no unconfirmed fees or delivery modes are assumed.
                </span>
              </div>
            </article>
          ))}

          <div className="notice-box">
            <p>
              <strong>Important note:</strong> Developmental enrichment programmes are clearly
              distinguished from therapy. For specialist therapy pathways, please visit{' '}
              <Link to="/child-development-therapy" style={{ color: '#155e53', textDecoration: 'underline' }}>
                Child Development &amp; Therapy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
