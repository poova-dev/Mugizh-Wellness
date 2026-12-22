import React from 'react';
import PageHero from '../components/PageHero';
import { SITE } from '../data/siteContent';

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Policy"
        title="Consent, Terms & Safeguarding"
        description="Draft placeholder covering enquiry consent, booking/cancellation principles and safeguarding information. Final wording to be approved by MUGIZH before publication."
        breadcrumbs={[{ label: 'Consent & Terms' }]}
      />

      <section className="section">
        <div className="container policy-content">
          <h2>1. Nature of website information</h2>
          <p>
            Content on this website is intended for general informational purposes about MUGIZH’s
            developmental programmes, parenting guidance, school partnerships and planned specialist
            pathways. It does not constitute clinical diagnosis or emergency medical advice.
          </p>

          <h2>2. Enquiries vs. confirmed bookings</h2>
          <p>
            Submitting an enquiry form on this website requests follow-up from MUGIZH and does not
            create an automatic confirmed appointment. Fees, schedules, delivery modes and
            cancellation policies are shared clearly prior to confirming any consultation or
            programme enrolment.
          </p>

          <h2>3. Enrichment vs. specialist therapy</h2>
          <p>
            Developmental enrichment programmes (such as <em>Growing Skills for Growing Children</em>)
            are not therapy or clinical intervention. Specialist therapy pathways are published as
            available only after provider credentials, eligibility and referral processes are
            confirmed.
          </p>

          <h2 id="safeguarding">4. Safeguarding &amp; respectful communication</h2>
          <p>
            MUGIZH is committed to respectful, ethical and child-safe environments across homes,
            schools and community spaces. Formal safeguarding procedures and escalation contacts
            will be finalised and published alongside approved clinical/school onboarding policies.
          </p>

          <p style={{ marginTop: '1.5rem' }}>
            Questions? Reach us at{' '}
            <a href={SITE.emailHref} style={{ color: '#155e53', textDecoration: 'underline' }}>
              {SITE.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
