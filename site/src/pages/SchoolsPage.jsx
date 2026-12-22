import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import Icon from '../components/Icon';
import CtaBanner from '../components/CtaBanner';
import { SCHOOL_COMPONENTS } from '../data/siteContent';

export default function SchoolsPage() {
  return (
    <>
      <PageHero
        eyebrow="For Schools & Institutions"
        title="The Whole School Programme"
        description="MUGIZH partners with schools to nurture the overall development of students by strengthening the ecosystem around them — students, educators, parents and school management."
        breadcrumbs={[{ label: 'For Schools' }]}
      >
        <Link to="/book-consultation?type=school-partnership" className="btn btn-primary">
          Partner with MUGIZH <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div>
            <span className="eyebrow eyebrow-orange">Institutional Approach</span>
            <h2>Supporting the whole school community</h2>
            <p>
              Strong student outcomes grow out of calm, responsive school cultures. Rather than
              isolated one-off talks, MUGIZH collaborates with leadership teams to build integrated
              programmes suited to your students’ age bands, educator goals and parent community.
            </p>
            <p style={{ marginBottom: 0 }}>
              Customised initiatives can be scoped around specific developmental themes, workshops,
              academic transitions or ongoing annual partnerships.
            </p>
          </div>
          <div className="media-card">
            <img
              src="/assets/schools-workshop.jpg"
              alt="Educator guiding small group of primary school students at a wooden table"
            />
          </div>
        </div>
      </section>

      <section className="section section-cream">
        <div className="container">
          <div className="section-header section-header-center">
            <span className="eyebrow">Five Integrated Components</span>
            <h2>Core pillars of The Whole School Programme</h2>
            <p>Each component can be tailored to your institution’s priorities and calendar.</p>
          </div>
          <div className="grid grid-3">
            {SCHOOL_COMPONENTS.map((comp) => (
              <article key={comp.number} className="card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div className="icon-badge icon-green">
                    <Icon name={comp.icon} />
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.1rem',
                      color: '#8f5892',
                    }}
                  >
                    {comp.number}
                  </span>
                </div>
                <h3>{comp.title}</h3>
                <p style={{ fontSize: '0.92rem', marginBottom: 0 }}>{comp.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="service-detail-card">
            <span className="eyebrow eyebrow-purple">Customised Initiatives</span>
            <h2>Designed around your school’s context</h2>
            <p style={{ maxWidth: '720px' }}>
              Every school has its own culture, language context and priorities. Share your school
              name, grade focus and goals through our school partnership enquiry option to start a
              tailored conversation.
            </p>
            <Link to="/book-consultation?type=school-partnership" className="btn btn-primary">
              Start a School Partnership Enquiry <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner
        title="Bring MUGIZH to your school"
        description="Connect with us to discuss The Whole School Programme, educator workshops or customised student and parent initiatives."
        primaryLabel="Partner with MUGIZH"
        primaryTo="/book-consultation?type=school-partnership"
      />
    </>
  );
}
