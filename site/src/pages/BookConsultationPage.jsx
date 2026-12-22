import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import PageHero from '../components/PageHero';
import { ENQUIRY_TYPES, SITE } from '../data/siteContent';

const INITIAL_STATE = {
  enquiryType: 'parent-child-consultation',
  name: '',
  phone: '',
  email: '',
  channel: 'whatsapp',
  context: '',
  message: '',
  consent: false,
  website: '', // honeypot spam protection
};

export default function BookConsultationPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const paramType = searchParams.get('type');
    if (paramType && ENQUIRY_TYPES.some((t) => t.value === paramType)) {
      setForm((prev) => ({ ...prev, enquiryType: paramType }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.phone.trim() && !form.email.trim()) {
      next.phone = 'Please provide a phone number or email address.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.consent) {
      next.consent = 'Please acknowledge the privacy notice before submitting.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Honeypot check for spam bots
    if (form.website) return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitted(true);
  };

  const selectedLabel =
    ENQUIRY_TYPES.find((t) => t.value === form.enquiryType)?.label || 'Enquiry';

  return (
    <>
      <PageHero
        eyebrow="Book a Consultation"
        title="Start with a simple, warm enquiry"
        description="This form sends an enquiry for a consultation, programme, therapy pathway, or school partnership — it is not an automatic confirmed appointment. Our team will follow up with suitable next steps."
        breadcrumbs={[{ label: 'Book a Consultation' }]}
      />

      <section className="section">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            {submitted ? (
              <div className="success-panel" role="status" aria-live="polite">
                <CheckCircle2
                  size={44}
                  color="#155e53"
                  style={{ margin: '0 auto 1rem' }}
                  aria-hidden="true"
                />
                <h2>Thank you, {form.name}. Your enquiry is ready.</h2>
                <p style={{ maxWidth: '480px', marginInline: 'auto' }}>
                  We have captured your <strong>{selectedLabel}</strong> details for follow-up via{' '}
                  <strong>{form.channel === 'whatsapp' ? 'WhatsApp' : form.channel === 'phone' ? 'phone call' : 'email'}</strong>.
                </p>
                <div className="notice-box" style={{ textAlign: 'left', margin: '1.25rem 0' }}>
                  <p style={{ fontSize: '0.86rem' }}>
                    <strong>Prototype routing note:</strong> Connect this form endpoint to your
                    preferred email/CRM routing before live launch. In the meantime, you can also
                    send this enquiry directly via WhatsApp or email below.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                  <a
                    href={`https://wa.me/918925080208?text=${encodeURIComponent(
                      `Hello MUGIZH, I am ${form.name}. Enquiry type: ${selectedLabel}. ${form.context ? `Context: ${form.context}. ` : ''}${form.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <MessageCircle size={17} aria-hidden="true" /> Send via WhatsApp
                  </a>
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => {
                      setForm(INITIAL_STATE);
                      setSubmitted(false);
                    }}
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-card" onSubmit={handleSubmit} noValidate>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>Enquiry Details</h2>
                <p style={{ fontSize: '0.9rem', marginBottom: '1.35rem' }}>
                  Fields marked * are required. Please keep notes brief and non-sensitive.
                </p>

                <div className="form-grid">
                  {/* Honeypot field */}
                  <div className="honeypot" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="field">
                    <label htmlFor="enquiryType">Enquiry type *</label>
                    <select
                      id="enquiryType"
                      name="enquiryType"
                      value={form.enquiryType}
                      onChange={handleChange}
                    >
                      {ENQUIRY_TYPES.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="field">
                    <label htmlFor="name">Adult / parent / contact name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                    />
                    {errors.name && <span className="field-error">{errors.name}</span>}
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="phone">Phone / WhatsApp number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 ..."
                        value={form.phone}
                        onChange={handleChange}
                      />
                      {errors.phone && <span className="field-error">{errors.phone}</span>}
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                      />
                      {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-grid form-grid-2">
                    <div className="field">
                      <label htmlFor="channel">Preferred contact channel *</label>
                      <select
                        id="channel"
                        name="channel"
                        value={form.channel}
                        onChange={handleChange}
                      >
                        <option value="whatsapp">WhatsApp</option>
                        <option value="phone">Phone call</option>
                        <option value="email">Email</option>
                      </select>
                    </div>
                    <div className="field">
                      <label htmlFor="context">Child age band / school name (optional)</label>
                      <input
                        id="context"
                        name="context"
                        type="text"
                        placeholder="e.g., Age 6–8, or school name"
                        value={form.context}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="message">Short message (optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      placeholder="Briefly share what you would like to ask about..."
                      value={form.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="notice-box notice-box-purple" style={{ margin: '0.25rem 0' }}>
                    <p style={{ display: 'flex', gap: '0.55rem', alignItems: 'flex-start', fontSize: '0.84rem' }}>
                      <ShieldAlert
                        size={17}
                        style={{ flexShrink: 0, marginTop: '0.15rem', color: '#8f5892' }}
                        aria-hidden="true"
                      />
                      <span>
                        Please do <strong>not</strong> share medical records, diagnoses, detailed
                        child histories or other sensitive information on this public form. Any
                        confidential details are collected separately through an approved process.
                      </span>
                    </p>
                  </div>

                  <label className="checkbox-row">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={form.consent}
                      onChange={handleChange}
                    />
                    <span>
                      I acknowledge the{' '}
                      <Link to="/privacy">Privacy Policy</Link> and{' '}
                      <Link to="/terms">Consent &amp; Terms</Link>, and consent to MUGIZH contacting
                      me regarding this enquiry. *
                    </span>
                  </label>
                  {errors.consent && <span className="field-error">{errors.consent}</span>}

                  <button type="submit" className="btn btn-primary" style={{ marginTop: '0.35rem' }}>
                    Submit Enquiry
                  </button>
                </div>
              </form>
            )}
          </div>

          <aside style={{ display: 'grid', gap: '1.25rem' }}>
            <div className="card">
              <h3>Prefer to reach out directly?</h3>
              <p style={{ fontSize: '0.92rem' }}>
                You can also connect via WhatsApp, phone or email for general enquiries and guidance
                on next steps.
              </p>
              <div style={{ display: 'grid', gap: '0.75rem', marginTop: '0.35rem' }}>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-orange"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={17} aria-hidden="true" /> WhatsApp Business
                </a>
                <a href={SITE.phoneHref} className="btn btn-outline" style={{ width: '100%' }}>
                  <Phone size={17} aria-hidden="true" /> {SITE.phoneDisplay}
                </a>
                <a href={SITE.emailHref} className="btn btn-outline" style={{ width: '100%' }}>
                  <Mail size={17} aria-hidden="true" /> {SITE.email}
                </a>
              </div>
            </div>

            <div className="card" style={{ background: 'var(--color-cream)' }}>
              <h3>What happens next?</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 0 }}>
                Your enquiry is categorised and routed to the appropriate team member (consultation,
                developmental/therapy pathway, programme, or school partnership). We confirm receipt
                and follow up with suitable options without promising unapproved turnaround times.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
