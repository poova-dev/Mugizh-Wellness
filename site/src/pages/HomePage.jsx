import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldAlert, Sprout } from 'lucide-react';
import Icon from '../components/Icon';
import CtaBanner from '../components/CtaBanner';
import { TextMorph } from '../components/TextMorph';
import {
  SITE,
  WHO_WE_SUPPORT,
  SERVICES,
  PROGRAMMES,
  SCHOOL_COMPONENTS,
  APPROACH_STEPS,
  WHY_CHOOSE_MUGIZH,
  RESOURCES,
} from '../data/siteContent';

const HERO_MORPH_WORDS = ['flourish.', 'connect.', 'develop.', 'grow.'];

export default function HomePage() {
  const flagship = PROGRAMMES[0];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_MORPH_WORDS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <>
      {/* 1. Hero */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-tagline">
              <span className="dot" aria-hidden="true" />
              <span>
                {SITE.brand} (<span className="tamil">{SITE.brandTamil}</span>) · {SITE.tagline}
              </span>
            </div>
            <h1>
              Helping children and families{' '}
              <span className="hero-morph-wrap">
                <TextMorph className="text-morph-word">
                  {HERO_MORPH_WORDS[wordIndex]}
                </TextMorph>
              </span>
            </h1>
            <p className="hero-copy">
              MUGIZH brings together child development, parenting support, professional guidance,
              skill-building programmes and school partnerships — helping children and families grow
              with confidence.
            </p>
            <div className="hero-actions">
              <Link to="/book-consultation" className="btn btn-primary">
                Book a Consultation <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn btn-outline">
                Explore Services
              </Link>
            </div>
            <div className="hero-trust">
              <span>
                <CheckCircle2 size={16} color="#155e53" aria-hidden="true" />
                Strengths-based &amp; family-centred
              </span>
              <span>
                <CheckCircle2 size={16} color="#155e53" aria-hidden="true" />
                Chennai, Tamil Nadu &amp; online
              </span>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-image-frame">
              <img
                src="/assets/hero-family.jpg"
                alt="A warm Indian family reading together at home in soft natural daylight"
              />
            </div>
            <div className="hero-floating-badge">
              <div
                className="icon-badge icon-green"
                style={{ marginBottom: 0, width: 42, height: 42, borderRadius: 12 }}
              >
                <Sprout size={20} aria-hidden="true" />
              </div>
              <div>
                <strong>Child &amp; Family Ecosystem</strong>
                <span>Development · Guidance · Schools · Community</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Support */}
      <section className="section">
        <div className="container">
          <div className="section-header section-header-center">
            <span className="eyebrow">Who We Support</span>
            <h2>Careful support for every part of a child’s world</h2>
            <p>
              We work alongside children, teens, parents, families, individuals and schools so
              growth is nurtured consistently across home, classroom and community.
            </p>
          </div>
          <div className="grid grid-4">
            {WHO_WE_SUPPORT.map((item) => (
              <div key={item.id} className="card">
                <div className={`icon-badge icon-${item.accent}`}>
                  <Icon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{item.description}</p>
                <Link to={item.to} className="link-arrow">
                  Explore <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Services (Six concise cards) */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-orange">Our Services</span>
            <h2>Six integrated pillars of support</h2>
            <p>
              Explore our six service categories to find the guidance, developmental programme or
              partnership best suited to your family or school.
            </p>
          </div>
          <div className="grid grid-3">
            {SERVICES.map((service) => (
              <article key={service.id} className="card">
                <div className={`icon-badge icon-${service.accent}`}>
                  <Icon name={service.icon} />
                </div>
                <h3>{service.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{service.short}</p>
                <ul className="chip-list">
                  {service.examples.slice(0, 3).map((ex) => (
                    <li key={ex} className="chip">
                      {ex}
                    </li>
                  ))}
                </ul>
                <Link to={`/services#${service.id}`} className="link-arrow">
                  Learn more <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Child Development & Therapy */}
      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow eyebrow-purple">Child Development &amp; Therapy</span>
            <h2>Coordinated multidisciplinary support pathways</h2>
            <p>
              For families seeking guidance around developmental, communication, emotional,
              behavioural or learning-related concerns, MUGIZH offers a structured pathway toward
              appropriate screening, consultation and specialist care.
            </p>
            <div className="notice-box notice-box-purple">
              <p style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start' }}>
                <ShieldAlert
                  size={18}
                  style={{ flexShrink: 0, marginTop: '0.18rem', color: '#8f5892' }}
                  aria-hidden="true"
                />
                <span>
                  <strong>Transparent availability:</strong> Specialist therapy pathways are being
                  onboarded with appropriately qualified professionals. Only confirmed services are
                  published as available.
                </span>
              </p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem', marginTop: '1.25rem' }}>
              <Link to="/child-development-therapy" className="btn btn-primary">
                Explore Pathways <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link to="/book-consultation?type=developmental-therapy" className="btn btn-outline">
                Therapy Enquiry
              </Link>
            </div>
          </div>

          <div className="media-card">
            <img
              src="/assets/guidance-space.jpg"
              alt="Calm, sunlit consultation and parent guidance room with cream armchairs and plants"
            />
          </div>
        </div>
      </section>

      {/* 5. Featured Programmes */}
      <section className="section section-sage">
        <div className="container">
          <div className="service-detail-card" style={{ borderColor: '#c7dfd8' }}>
            <div className="split" style={{ alignItems: 'start' }}>
              <div>
                <span className="eyebrow eyebrow-orange">Featured Programme</span>
                <h2>{flagship.title}</h2>
                <p style={{ fontWeight: 500, color: '#155e53', marginBottom: '0.75rem' }}>
                  {flagship.subtitle}
                </p>
                <p>{flagship.description}</p>
                <ul className="chip-list">
                  {flagship.focusAreas.map((area) => (
                    <li key={area} className="chip chip-enrichment">
                      {area}
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1rem' }}>
                  <Link to="/programmes" className="btn btn-primary">
                    View Programme Details <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <Link to="/book-consultation?type=programme-enquiry" className="btn btn-outline">
                    Enquire for Upcoming Batches
                  </Link>
                </div>
              </div>

              <div className="grid grid-2" style={{ gap: '0.85rem' }}>
                {flagship.details.map((spec) => (
                  <div key={spec.label} className="spec-item">
                    <span>{spec.label}</span>
                    <strong>{spec.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. For Schools */}
      <section className="section">
        <div className="container split">
          <div className="media-card">
            <img
              src="/assets/schools-workshop.jpg"
              alt="An Indian educator guiding four primary school children in a calm small-group learning activity"
            />
          </div>

          <div>
            <span className="eyebrow">For Schools</span>
            <h2>The Whole School Programme</h2>
            <p>
              MUGIZH partners with schools to nurture the overall development of students by
              strengthening the entire ecosystem around them — students, educators, parents and
              school leadership.
            </p>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '1rem 0 1.5rem',
                display: 'grid',
                gap: '0.6rem',
              }}
            >
              {SCHOOL_COMPONENTS.map((comp) => (
                <li
                  key={comp.number}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.95rem' }}
                >
                  <CheckCircle2 size={18} color="#155e53" aria-hidden="true" />
                  <span>
                    <strong style={{ color: '#0e443c' }}>{comp.title}:</strong>{' '}
                    <span style={{ color: '#52625e' }}>{comp.description}</span>
                  </span>
                </li>
              ))}
            </ul>
            <Link to="/for-schools" className="btn btn-primary">
              Partner with MUGIZH <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. MUGIZH Approach */}
      <section className="section section-cream">
        <div className="container">
          <div className="section-header section-header-center">
            <span className="eyebrow">MUGIZH Approach</span>
            <h2>Connect → Explore → Develop → Grow</h2>
            <p>
              A calm, four-step pathway designed to help families and schools move from questions to
              clear, supportive everyday progress.
            </p>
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

      {/* 8. Why Choose MUGIZH */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-purple">Why Choose MUGIZH</span>
            <h2>Warm, practical and grounded in trust</h2>
            <p>
              We bring together professional perspective and everyday empathy — without cold
              clinical jargon or unrealistic promises.
            </p>
          </div>
          <div className="grid grid-4">
            {WHY_CHOOSE_MUGIZH.map((item) => (
              <div key={item.title} className="card">
                <div className="icon-badge icon-green">
                  <Icon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Meet Our Experts */}
      <section className="section section-sage">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Meet Our Experts</span>
            <h2>Led by experience, built with care</h2>
            <p>
              We feature only verified founder and team profiles. As specialist therapy providers
              are confirmed, their credentials and profiles will be added here.
            </p>
          </div>
          {SITE.confirmedExperts.map((expert) => (
            <div key={expert.id} className="expert-card">
              <div className="avatar-monogram" aria-hidden="true">
                {expert.initials}
              </div>
              <div>
                <h3 style={{ marginBottom: '0.2rem' }}>{expert.name}</h3>
                <p
                  style={{
                    color: '#155e53',
                    fontWeight: 500,
                    fontSize: '0.92rem',
                    marginBottom: '0.5rem',
                  }}
                >
                  {expert.role}
                </p>
                <p style={{ fontSize: '0.94rem', marginBottom: '0.75rem' }}>{expert.bio}</p>
                <Link to="/about" className="link-arrow">
                  Read MUGIZH’s story <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Community & Resources */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow eyebrow-orange">Community &amp; Resources</span>
            <h2>{SITE.communityName} — under MUGIZH</h2>
            <p>
              Practical parenting tips, discussions, home-learning activities and curated resources
              to support families in everyday life.
            </p>
          </div>
          <div className="grid grid-3">
            {RESOURCES.map((res) => (
              <article key={res.id} className="card">
                <span className={`eyebrow ${res.accent !== 'green' ? `eyebrow-${res.accent}` : ''}`}>
                  {res.category}
                </span>
                <h3>{res.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{res.summary}</p>
                <Link to="/resources" className="link-arrow">
                  Read in Resources <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <CtaBanner />
    </>
  );
}
