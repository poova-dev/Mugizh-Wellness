import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { PROGRAMMES } from '../data/siteContent';

export default function ProgrammesPage() {
  const flagship = PROGRAMMES.find((p) => p.isFlagship);
  const otherProgrammes = PROGRAMMES.filter((p) => !p.isFlagship);

  return (
    <>
      <PageHero
        eyebrow="Programmes"
        eyebrowVariant="orange"
        title="Structured developmental programmes & workshops"
        description="Inclusive, activity-based enrichment for children, alongside practical programmes for parents, adolescents and schools."
        breadcrumbs={[{ label: 'Programmes' }]}
      >
        <Link to="/book-consultation?type=programme-enquiry" className="btn btn-primary">
          Enquire About Programmes <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="service-detail-card" style={{ borderColor: '#f2d39c', background: '#fffcf5' }}>
            <span className="eyebrow eyebrow-orange">{flagship.badge}</span>
            <h2>{flagship.title}</h2>
            <p style={{ color: '#155e53', fontWeight: 500, fontSize: '1.02rem' }}>{flagship.subtitle}</p>
            <p style={{ maxWidth: '760px' }}>{flagship.description}</p>

            <div className="spec-grid">
              {flagship.details.map((spec) => (
                <div key={spec.label} className="spec-item" style={{ background: '#fff' }}>
                  <span>{spec.label}</span>
                  <strong>{spec.value}</strong>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '1.05rem', marginBottom: '0.35rem' }}>Focus Areas</h3>
            <ul className="chip-list">
              {flagship.focusAreas.map((area) => (
                <li key={area} className="chip chip-enrichment">
                  {area}
                </li>
              ))}
            </ul>

            <div className="notice-box">
              <p style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <Info
                  size={18}
                  style={{ flexShrink: 0, marginTop: '0.18rem', color: '#b46900' }}
                  aria-hidden="true"
                />
                <span>{flagship.note}</span>
              </p>
            </div>

            <Link to="/book-consultation?type=programme-enquiry" className="btn btn-primary">
              Enquire for Upcoming Batches <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">More Offerings</span>
            <h2>Additional programme categories</h2>
            <p>
              Programme cards are structured for easy updates as upcoming batches, dates, venues and
              registration links are confirmed.
            </p>
          </div>
          <div className="grid grid-3">
            {otherProgrammes.map((prog) => (
              <article key={prog.id} className="card">
                <span className="eyebrow">{prog.badge}</span>
                <h3>{prog.title}</h3>
                <p style={{ color: '#155e53', fontWeight: 500, fontSize: '0.88rem', marginBottom: '0.5rem' }}>
                  {prog.subtitle}
                </p>
                <p style={{ fontSize: '0.92rem' }}>{prog.description}</p>
                <ul className="chip-list">
                  {prog.focusAreas.map((area) => (
                    <li key={area} className="chip">
                      {area}
                    </li>
                  ))}
                </ul>
                <Link to={prog.ctaTo} className="link-arrow">
                  {prog.ctaLabel || 'Enquire'} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Interested in the next batch?"
        description="Leave a quick enquiry and we will share confirmed dates, age-group fit, delivery format and enrolment details once scheduled."
        primaryLabel="Enquire Now"
        primaryTo="/book-consultation?type=programme-enquiry"
      />
    </>
  );
}
