import React, { useState } from 'react';
import { siteConfig } from '../content/site.config';
import { PageMeta } from '../components/PageMeta';
import { Reveal } from '../components/Reveal';
import { SocialLinks } from '../components/SocialLinks';
import { BracketButton } from '../components/BracketButton';
import { IconCheck, IconCopy } from '../components/Icons';

const INITIAL = {
  name: '',
  email: '',
  organisation: '',
  topic: 'early-access',
  message: '',
};

function validateField(name, value) {
  const v = value.trim();
  if (name === 'name' && v.length < 2) return 'Enter your name (at least 2 characters).';
  if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Enter a valid email address.';
  if (name === 'message' && v.length < 12) return 'Provide a short message (at least 12 characters).';
  return '';
}

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState(null);
  const [copiedGmail, setCopiedGmail] = useState(false);

  const onBlur = (e) => {
    const { name, value } = e.target;
    const msg = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      message: validateField('message', form.message),
    };
    setErrors(nextErrors);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    const endpoint = siteConfig.contact.formEndpoint;

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...form, source: 'SHUGO Website' }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmittedPayload({ ...form, delivered: true, timestamp: new Date().toISOString() });
        setForm(INITIAL);
        setSubmitting(false);
        return;
      } catch {
        // Fallback to Gmail compose handoff if endpoint fails
      }
    }

    setTimeout(() => {
      setSubmitting(false);
      setSubmittedPayload({ ...form, delivered: false, timestamp: new Date().toISOString() });
      setForm(INITIAL);
    }, 300);
  };

  const copyGmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.contact.email);
      setCopiedGmail(true);
      setTimeout(() => setCopiedGmail(false), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border-strong)',
    background: 'var(--bg)',
    fontSize: '0.92rem',
  };

  return (
    <div className="section">
      <PageMeta
        title="Contact SHUGO"
        description="Get in touch with SHUGO via Google Mail (Gmail), GitHub, or LinkedIn."
      />
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">// DIRECT DISPATCH</span>
            <h1 className="section-title">Contact SHUGO</h1>
            <p className="section-lead">
              Reach out directly via Google Mail (Gmail) or send an inquiry below regarding early previews, architecture discussions, or collaboration.
            </p>
          </div>
        </Reveal>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', alignItems: 'start' }}>
          <form
            onSubmit={onSubmit}
            noValidate
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div>
              <label htmlFor="contact-name" className="mono" style={{ display: 'block', fontSize: '0.78rem', marginBottom: '5px' }}>
                Name *
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={onChange}
                onBlur={onBlur}
                style={inputStyle}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && (
                <div role="alert" aria-live="polite" style={{ color: 'var(--sem-malicious-text)', fontSize: '0.78rem', marginTop: '4px' }}>
                  {errors.name}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="mono" style={{ display: 'block', fontSize: '0.78rem', marginBottom: '5px' }}>
                Your Email *
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                onBlur={onBlur}
                style={inputStyle}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && (
                <div role="alert" aria-live="polite" style={{ color: 'var(--sem-malicious-text)', fontSize: '0.78rem', marginTop: '4px' }}>
                  {errors.email}
                </div>
              )}
            </div>

            <div>
              <label htmlFor="contact-org" className="mono" style={{ display: 'block', fontSize: '0.78rem', marginBottom: '5px' }}>
                Organisation (Optional)
              </label>
              <input
                id="contact-org"
                name="organisation"
                type="text"
                value={form.organisation}
                onChange={onChange}
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="contact-topic" className="mono" style={{ display: 'block', fontSize: '0.78rem', marginBottom: '5px' }}>
                Inquiry Topic
              </label>
              <select
                id="contact-topic"
                name="topic"
                value={form.topic}
                onChange={onChange}
                style={inputStyle}
              >
                <option value="early-access">Private Alpha / Early Access</option>
                <option value="security">Architecture &amp; Policy Gate Inquiry</option>
                <option value="collaboration">Engineering Collaboration</option>
                <option value="general">General Inquiry</option>
              </select>
            </div>

            <div>
              <label htmlFor="contact-msg" className="mono" style={{ display: 'block', fontSize: '0.78rem', marginBottom: '5px' }}>
                Message *
              </label>
              <textarea
                id="contact-msg"
                name="message"
                rows={4}
                value={form.message}
                onChange={onChange}
                onBlur={onBlur}
                style={inputStyle}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && (
                <div role="alert" aria-live="polite" style={{ color: 'var(--sem-malicious-text)', fontSize: '0.78rem', marginTop: '4px' }}>
                  {errors.message}
                </div>
              )}
            </div>

            <BracketButton type="submit" variant="primary" disabled={submitting} cursorLabel="TRANSMIT">
              {submitting ? 'Dispatching...' : 'Prepare Inquiry'}
            </BracketButton>

            {submittedPayload && (
              <div
                role="status"
                aria-live="polite"
                style={{
                  marginTop: '8px',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--surface-code)',
                  border: '1px solid var(--sem-verified)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--sem-verified-text)',
                }}
              >
                {submittedPayload.delivered
                  ? `✓ Message delivered to ${siteConfig.contact.email} at ${submittedPayload.timestamp}.`
                  : `✓ Inquiry validated at ${submittedPayload.timestamp}.`}{' '}
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                    siteConfig.contact.email
                  )}&su=${encodeURIComponent(
                    `[SHUGO ${submittedPayload.topic}] from ${submittedPayload.name}`
                  )}&body=${encodeURIComponent(submittedPayload.message)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open pre-filled in Gmail →
                </a>
              </div>
            )}
          </form>

          <aside
            data-cursor="card"
            data-cursor-label="GMAIL"
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border-strong)',
              borderRadius: 'var(--radius-md)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            <div>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)', marginBottom: '6px' }}>
                DIRECT GOOGLE MAIL (GMAIL)
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                <a
                  href={siteConfig.contact.gmailComposeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono"
                  style={{ fontSize: '0.95rem', fontWeight: 600 }}
                >
                  {siteConfig.contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyGmail}
                  data-cursor-label="COPY"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '4px',
                    padding: '4px 8px',
                    borderRadius: 'var(--radius-xs)',
                    border: '1px solid var(--border-strong)',
                    background: 'var(--bg)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                  }}
                >
                  {copiedGmail ? <IconCheck /> : <IconCopy />}
                  <span>{copiedGmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p style={{ fontSize: '0.84rem', marginTop: '8px', marginBottom: 0 }}>
                {siteConfig.contact.location} · {siteConfig.contact.responseSla}
              </p>
            </div>

            <div>
              <div className="mono" style={{ fontSize: '0.74rem', color: 'var(--primary)', marginBottom: '8px' }}>
                OFFICIAL CHANNELS
              </div>
              <SocialLinks socials={siteConfig.socials} showComingSoon={false} />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
