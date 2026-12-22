import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Compass } from 'lucide-react';
import PageHero from '../components/PageHero';
import CtaBanner from '../components/CtaBanner';
import { SITE, APPROACH_STEPS } from '../data/siteContent';

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About MUGIZH"
        title="Understanding every child. Nurturing every family."
        description="MUGIZH is an integrated child and family development organisation bringing together developmental programmes, parenting guidance, psychological support, specialist pathways, school partnerships and community learning."
        breadcrumbs={[{ label: 'About Us' }]}
      >
        <Link to="/book-consultation" className="btn btn-primary">
          Book a Consultation <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow eyebrow-orange">Our Story &amp; Name</span>
            <h2>
              Why <span className="tamil">{SITE.brandTamil}</span> (MUGIZH)?
            </h2>
            <p>
              <strong>MUGIZH</strong> (<span className="tamil">{SITE.brandTamil}</span>) evokes the
              idea of blossoming and growth. We believe every child has potential, and that with
              understanding, guidance and supportive environments, children and families can
              flourish.
            </p>
            <p>
              Rather than operating solely as a counselling centre, therapy clinic or activity
              centre, MUGIZH brings together the child and the people and systems around them —
              parents, caregivers, educators, schools and community.
            </p>
          </div>
          <div className="media-card">
            <img
              src="/assets/mugizh-variants.jpg"
              alt="MUGIZH English and Tamil brand lockups across warm cream, sage and forest green"
              style={{ objectFit: 'contain', background: '#fdf5e1', padding: '1rem' }}
            />
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container grid grid-2" style={{ gap: '1.75rem' }}>
          <div className="card">
            <div className="icon-badge icon-green">
              <Sparkles size={22} aria-hidden="true" />
            </div>
            <h2>Our Vision</h2>
            <p style={{ marginBottom: 0 }}>
              To create a world where every child has the opportunity to discover their potential,
              develop with confidence and flourish in a nurturing family, school and community.
            </p>
          </div>

          <div className="card">
            <div className="icon-badge icon-orange">
              <Compass size={22} aria-hidden="true" />
            </div>
            <h2>Our Mission</h2>
            <p style={{ marginBottom: 0 }}>
              To empower children, adolescents, parents, families and schools through accessible,
              evidence-informed developmental guidance, skill-building programmes, professional
              support and meaningful partnerships that strengthen wellbeing, learning and everyday
              life.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header section-header-center">
            <span className="eyebrow">Our Four-Step Approach</span>
            <h2>Connect → Explore → Develop → Grow</h2>
            <p>Every conversation, programme and partnership follows a thoughtful, collaborative rhythm.</p>
          </div>
          <div className="approach-grid">
            {APPROACH_STEPS.map((item) => (
              <div key={item.step} className="approach-step">
                <span
                  className={`step-num ${
                    item.accent === 'orange'
                      ? 'step-num-orange'
                      : item.accent === 'purple'
                      ? 'step-num-purple'
                      : ''
                  }`}
                >
                  {item.step}
                </span>
                <h3>{item.title}</h3>
                <p style={{ fontSize: '0.92rem', marginBottom: 0 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-sage">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-purple">Founder</span>
            <h2>{SITE.founder.name}</h2>
            <p>{SITE.founder.role}</p>
          </div>
          <div className="expert-card">
            <div className="avatar-monogram" aria-hidden="true">
              SM
            </div>
            <div>
              <h3 style={{ marginBottom: '0.35rem' }}>{SITE.founder.name}</h3>
              <p style={{ color: '#155e53', fontWeight: 500, fontSize: '0.92rem', marginBottom: '0.6rem' }}>
                {SITE.founder.role}
              </p>
              <p style={{ marginBottom: '0.65rem' }}>{SITE.founder.shortBio}</p>
              <p style={{ fontSize: '0.84rem', fontStyle: 'italic', marginBottom: 0 }}>
                {SITE.founder.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
