import React from 'react';
import PageHero from '../components/PageHero';
import { SITE } from '../data/siteContent';

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Policy"
        title="Privacy Policy"
        description="Draft placeholder aligned with the MUGIZH Phase 1 brief. Final policy wording should be reviewed and approved by the founder before live launch."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
      />

      <section className="section">
        <div className="container policy-content">
          <h2>1. Information we collect via this website</h2>
          <p>
            When you submit an enquiry through our public form, we collect basic contact details
            such as your name, preferred phone number and/or email address, enquiry category,
            optional age band or school name, and a brief non-sensitive message.
          </p>

          <h2>2. Sensitive &amp; child health information</h2>
          <p>
            Please do <strong>not</strong> submit medical records, clinical diagnoses, detailed
            child histories or other sensitive personal information through public website forms. If
            such information is ever required for a confirmed professional service, it will be
            collected separately through an approved, confidential process.
          </p>

          <h2>3. How we use your information</h2>
          <ul>
            <li>To respond to your consultation, programme, therapy pathway, or school enquiry.</li>
            <li>To route your message to the appropriate MUGIZH team member.</li>
            <li>To share confirmed availability, delivery format and next steps you request.</li>
          </ul>

          <h2>4. Contact regarding privacy</h2>
          <p>
            For questions about data handling or privacy, please write to{' '}
            <a href={SITE.emailHref} style={{ color: '#155e53', textDecoration: 'underline' }}>
              {SITE.email}
            </a>{' '}
            or call <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>.
          </p>
        </div>
      </section>
    </>
  );
}
