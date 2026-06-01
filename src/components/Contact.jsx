import { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Briefcase, ArrowUpRight, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';

// ── Inline SVGs for icons missing in this lucide-react version ──────────────
function GithubIcon({ size = 16 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
// ────────────────────────────────────────────────────────────────────────────

// ╔══════════════════════════════════════════════════╗
// ║  PASTE YOUR EMAILJS CREDENTIALS BELOW           ║
// ╠══════════════════════════════════════════════════╣
// ║  Dashboard → Email Services   → Service ID      ║
// ║  Dashboard → Email Templates  → Template ID     ║
// ║  Dashboard → Account → General → Public Key     ║
// ╚══════════════════════════════════════════════════╝
const EMAILJS_SERVICE_ID = 'service_yyx1xzr';
const EMAILJS_TEMPLATE_ID = 'template_6ikfylj';
const EMAILJS_PUBLIC_KEY = 'vSODMB3BjtSZ5QBRU';

// ── EmailJS template variables expected (set these in your template) ─────────
// {{from_name}}   → sender's name
// {{from_email}}  → sender's email
// {{message}}     → project brief
// {{to_name}}     → "Jeel"  (set as static in template or pass below)
// ────────────────────────────────────────────────────────────────────────────

const LINKS = [
  {
    Icon: Mail,
    label: 'Email',
    value: 'zeelhirapara33@gmail.com',
    href: 'mailto:zeelhirapara33@gmail.com',
  },
  {
    Icon: LinkedinIcon,
    label: 'LinkedIn',
    value: '/in/jeel-hirapara',
    href: 'https://www.linkedin.com/in/jeel-hirapara-ba1655379/',
  },
  {
    Icon: Briefcase,
    label: 'Upwork',
    value: '@jeelhirapara',
    href: 'https://www.upwork.com/freelancers/~01515fff959456c02d?mp_source=share',
  },
  {
    Icon: GithubIcon,
    label: 'GitHub',
    value: '@zeelhirapara',
    href: 'https://github.com/zeelhirapara',
  },
];

export default function Contact() {
  const ref = useRef(null);
  const formRef = useRef(null);

  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [touched, setTouched] = useState({});
  const [values, setValues] = useState({ name: '', email: '', brief: '' });
  const [errMsg, setErrMsg] = useState('');

  // ── Init EmailJS + scroll-reveal ──────────────────────────────────────────
  useEffect(() => {
    // v4: initialise with publicKey object
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // ── Validation ─────────────────────────────────────────────────────────────
  const isEmailValid = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  const errors = {
    name: !values.name.trim() ? 'Name is required' : '',
    email: !isEmailValid(values.email) ? 'Valid email required' : '',
    brief: values.brief.trim().length < 10 ? 'Please add a bit more detail' : '',
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const handleChange = (e) =>
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  const handleBlur = (e) =>
    setTouched((t) => ({ ...t, [e.target.name]: true }));

  // ── Submit via EmailJS ─────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, brief: true });
    if (hasErrors) return;

    setStatus('sending');
    setErrMsg('');

    const templateParams = {
      from_name: values.name,
      from_email: values.email,
      message: values.brief,
      to_name: 'Jeel',
      reply_to: values.email,
    };

    try {
      // v4 API: 4th arg is { publicKey } object (not a plain string)
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY },
      );
      console.log('EmailJS success:', result);

      setStatus('sent');
      setValues({ name: '', email: '', brief: '' });
      setTouched({});
      setTimeout(() => setStatus('idle'), 6000);
    } catch (err) {
      // Log the real error so we can debug
      const detail = err?.text || err?.message || JSON.stringify(err);
      console.error('EmailJS error:', err, '| detail:', detail);
      setErrMsg(`Send failed: ${detail}. Or email me at zeelhirapara33@gmail.com`);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 6000);
    }
  };

  return (
    <section id="contact" ref={ref} className="contact-section">
      <div className="contact-glow" />

      <div className="section-label reveal font-mono">
        <span className="num">05</span>
        <span className="line" />
        Contact
      </div>

      <div className="contact-grid">
        {/* ── Left: headline + social links ─────────────────────────────── */}
        <div className="reveal" style={{ transitionDelay: '0.05s' }}>
          <h2 className="contact-headline font-display">
            Got an idea?<br />
            <span className="text-gradient">Let&apos;s build it.</span>
          </h2>
          <p style={{ marginTop: 24, color: 'var(--muted-foreground)', maxWidth: 400, lineHeight: 1.7 }}>
            I&apos;m currently taking on freelance projects for the 2026 cycle.
            Drop a line and I&apos;ll get back within 24 hours.
          </p>

          <div className="contact-links">
            {LINKS.map(({ Icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="contact-link">
                <div className="contact-link-left">
                  <Icon size={16} className="cl-icon" />
                  <div>
                    <div className="cl-label font-mono">{label}</div>
                    <div className="cl-value">{value}</div>
                  </div>
                </div>
                <ArrowUpRight size={16} className="cl-arrow" />
              </a>
            ))}
          </div>
        </div>

        {/* ── Right: contact form ────────────────────────────────────────── */}
        <div className="reveal" style={{ transitionDelay: '0.15s' }}>
          <div className="contact-form-wrap">

            {/* ✅ Success state */}
            {status === 'sent' && (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: 16, padding: '48px 24px', textAlign: 'center',
                animation: 'fadeIn 0.4s ease',
              }}>
                <CheckCircle size={48} style={{ color: 'var(--accent)' }} />
                <h3 className="font-display" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  Message sent!
                </h3>
                <p style={{ color: 'var(--muted-foreground)', fontSize: '0.9rem', maxWidth: 280 }}>
                  Thanks for reaching out. I&apos;ll reply within 24 hours. 🚀
                </p>
              </div>
            )}

            {/* ⚠ Error banner */}
            {status === 'error' && (
              <div className="error-banner">
                <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 1 }} />
                <span>{errMsg}</span>
              </div>
            )}

            {/* 📝 Form (hidden after success) */}
            {status !== 'sent' && (
              <form ref={formRef} onSubmit={handleSubmit} noValidate>

                {/* Name */}
                <div className="form-group">
                  <label htmlFor="cf-name" className="form-label font-mono">Your name</label>
                  <input
                    id="cf-name" type="text" name="name" required
                    placeholder="Jane Doe"
                    className={`form-input${touched.name && errors.name ? ' input-error' : ''}`}
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="name"
                  />
                  {touched.name && errors.name && (
                    <span className="field-error font-mono">{errors.name}</span>
                  )}
                </div>

                {/* Email */}
                <div className="form-group">
                  <label htmlFor="cf-email" className="form-label font-mono">Email</label>
                  <input
                    id="cf-email" type="email" name="email" required
                    placeholder="jane@company.com"
                    className={`form-input${touched.email && errors.email ? ' input-error' : ''}`}
                    value={values.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    autoComplete="email"
                  />
                  {touched.email && errors.email && (
                    <span className="field-error font-mono">{errors.email}</span>
                  )}
                </div>

                {/* Project brief */}
                <div className="form-group">
                  <label htmlFor="cf-brief" className="form-label font-mono">Project brief</label>
                  <textarea
                    id="cf-brief" name="brief" required rows={5}
                    placeholder="Tell me about your project…"
                    className={`form-textarea${touched.brief && errors.brief ? ' input-error' : ''}`}
                    value={values.brief}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.brief && errors.brief && (
                    <span className="field-error font-mono">{errors.brief}</span>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="btn-submit"
                  disabled={status === 'sending'}
                  style={{ opacity: status === 'sending' ? 0.75 : 1, marginTop: 20 }}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader size={16} style={{ animation: 'spin 1s linear infinite' }} />
                      Sending…
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      Send message
                    </>
                  )}
                </button>

              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
