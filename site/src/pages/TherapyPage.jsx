import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldAlert } from 'lucide-react';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import CtaBanner from '../components/CtaBanner';
import { SITE, THERAPY_PATHWAYS } from '../data/siteContent';

const HOW_IT_WORKS = [
  { step: '01', title: 'Initial Enquiry', desc: 'Share brief, non-sensitive context through our enquiry form or WhatsApp.' },
  { step: '02', title: 'Appropriate Consultation', desc: 'Speak with the right contact to understand concerns without self-diagnosing.' },
  { step: '03', title: 'Recommended Pathway', desc: 'Identify suitable screening, enrichment, guidance or specialist referral options.' },
  { step: '04', title: 'Clear Next Steps', desc: 'Confirm provider credentials, eligibility, mode of delivery and follow-up.' },
];

export default function TherapyPage() {
  return (
    <>
      <PageHero
        eyebrow="Child Development & Therapy"
        eyebrowVariant="purple"
        title="Coordinated multidisciplinary support for children and families"
        description="Seeking clarity on developmental, communication, emotional, behavioural or learning-related concerns can feel overwhelming. MUGIZH helps families understand suitable pathways calmly, ethically and without self-diagnosis."
        breadcrumbs={[{ label: 'Child Development & Therapy' }]}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link to="/book-consultation?type=developmental-therapy" className="btn btn-primary">
            Therapy Enquiry <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link to="/book-consultation" className="btn btn-outline">
            Book a Consultation
          </Link>
        </div>
      </PageHero>

      <section className="section" style={{ paddingBottom: '2rem' }}>
        <div className="container">
          <div className="notice-box notice-box-purple" style={{ marginTop: 0 }}>
            <p style={{ display: 'flex', gap: '0.65rem', alignItems: 'flex-start' }}>
              <ShieldAlert
                size={20}
                style={{ flexShrink: 0, marginTop: '0.15rem', color: '#8f5892' }}
                aria-hidden="true"
              />
              <span>
                <strong>Important publishing &amp; availability notice:</strong> MUGIZH intends to
                onboard appropriately qualified professionals for specialist services. The pathways
                below represent <strong>planned service pathways</strong> — not a statement that all
                therapies are currently active. Individual therapies will be published as{' '}
                <em>Available</em> only after provider credentials, eligibility, delivery mode,
                scope and referral processes are confirmed. The founder is not presented as the
                provider of every therapy.
              </span>
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '1.5rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-purple">Support Pathways</span>
            <h2>Seven coordinated developmental &amp; specialist pathways</h2>
            <p>
              Each pathway has a clear scope so families know what kind of support to ask about and
              what qualifies as an appropriate referral.
            </p>
          </div>
          <div className="grid grid-3">
            {THERAPY_PATHWAYS.map((pathway) => (
              <article key={pathway.id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                  <div className="icon-badge icon-purple">
                    <Icon name={pathway.icon} />
                  </div>
                  <span className="chip chip-status">{pathway.status}</span>
                </div>
                <h3>{pathway.title}</h3>
                <p style={{ fontSize: '0.92rem', marginBottom: '1rem' }}>{pathway.scope}</p>
                <Link to="/book-consultation?type=developmental-therapy" className="link-arrow">
                  Enquire about availability <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header section-header-center">
            <span className="eyebrow">How Support Works</span>
            <h2>A thoughtful, step-by-step process</h2>
            <p>We focus on clear communication and matching families with appropriately qualified care.</p>
          </div>
          <div className="approach-grid">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="approach-step">
                <span className="step-num step-num-purple">{item.step}</span>
                <h3>{item.title}</h3>
                <p style={{ fontSize: '0.92rem', marginBottom: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Meet Confirmed Experts</span>
            <h2>Verified profiles only</h2>
            <p>
              No placeholder clinician profiles are displayed. Specialist providers will be listed
              here once their qualifications, scope and availability are formally confirmed.
            </p>
          </div>
          {SITE.confirmedExperts.map((expert) => (
            <div key={expert.id} className="expert-card">
              <div className="avatar-monogram" aria-hidden="true">
                {expert.initials}
              </div>
              <div>
                <h3 style={{ marginBottom: '0.2rem' }}>{expert.name}</h3>
                <p style={{ color: '#155e53', fontWeight: 500, fontSize: '0.92rem', marginBottom: '0.45rem' }}>
                  {expert.role}
                </p>
                <p style={{ fontSize: '0.92rem', marginBottom: 0 }}>
                  Leads overall MUGIZH direction, parent guidance, developmental programmes and
                  coordinating suitable enquiries toward qualified specialist pathways when needed.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner
        title="Unsure which pathway fits your child?"
        description="Send a short, non-sensitive enquiry and our team will guide you on the right consultation or referral next step."
        primaryLabel="Therapy Enquiry"
        primaryTo="/book-consultation?type=developmental-therapy"
      />
    </>
  );
}
