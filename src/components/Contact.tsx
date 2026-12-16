import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Send, CheckCircle, Github, Linkedin, AlertCircle } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useLang } from '../i18n/LanguageContext';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

/** Only treat EmailJS as configured when real values are present (not the .env.example placeholders). */
const EMAILJS_READY = Boolean(
  EMAILJS_SERVICE_ID &&
    EMAILJS_TEMPLATE_ID &&
    EMAILJS_PUBLIC_KEY &&
    !EMAILJS_SERVICE_ID.startsWith('your_') &&
    !EMAILJS_PUBLIC_KEY.startsWith('your_')
);

const INPUT_CLASS =
  'w-full px-4 py-3 bg-white/[0.04] border border-white/8 rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500/50 focus:bg-white/[0.06] transition-all duration-200 font-sans';

const Contact = () => {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mailtoOpened, setMailtoOpened] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { ref: titleRef, visible: titleVisible } = useScrollReveal();
  const { ref: leftRef, visible: leftVisible } = useScrollReveal(0.1);
  const { ref: rightRef, visible: rightVisible } = useScrollReveal(0.1);

  const CONTACT_ITEMS = [
    { icon: Mail, label: t.contact.email, value: 'alejandrocp.dev@gmail.com', href: 'mailto:alejandrocp.dev@gmail.com' },
    { icon: Phone, label: t.contact.phone, value: '+34 622 713 901', href: 'tel:+34622713901' },
    { icon: MapPin, label: t.contact.location, value: 'Málaga, España', href: 'https://www.google.com/maps/search/?api=1&query=Malaga' },
  ];

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    if (!EMAILJS_READY) {
      // No EmailJS keys in this build: fall back to the visitor's mail client with the message prefilled.
      const subject = encodeURIComponent(form.subject || 'Contacto desde nol3.vercel.app');
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:alejandrocp.dev@gmail.com?subject=${subject}&body=${body}`;
      setMailtoOpened(true);
      setSubmitting(false);
      return;
    }
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID as string,
        EMAILJS_TEMPLATE_ID as string,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY as string }
      );
      setSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err: unknown) {
      let msg = 'Error desconocido';
      if (err instanceof Error) {
        msg = err.message;
      } else if (err && typeof err === 'object' && 'text' in err) {
        msg = String((err as { text: unknown }).text);
      }
      setError(`${t.contact.error} ${msg}`);    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-surface relative">
      <div className="section-divider" />

      <div className="container mx-auto px-6 max-w-6xl">
        {/* Title */}
        <div
          ref={titleRef}
          className={`reveal ${titleVisible ? 'visible' : ''} mb-16`}
        >
          <p className="text-blue-400 font-mono text-xs mb-3 tracking-[0.2em] uppercase">
            {t.contact.section}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            {t.contact.title}
          </h2>
          <span className="title-accent" />
        </div>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
          {/* Left */}
          <div
            ref={leftRef}
            className={`reveal-left ${leftVisible ? 'visible' : ''} space-y-8`}
            style={{ transitionDelay: '80ms' }}
          >
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-white">
                {t.contact.heading}
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                {t.contact.text}
              </p>
            </div>

            {/* Contact items */}
            <div className="space-y-3">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 p-4 card-glow rounded-xl"
                >
                  <div className="w-10 h-10 bg-blue-600/10 rounded-lg flex items-center justify-center group-hover:bg-blue-600/20 transition-colors duration-200 flex-shrink-0">
                    <Icon size={17} className="text-blue-400" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-0.5">{label}</p>
                    <p className="text-slate-200 text-sm group-hover:text-white transition-colors duration-200">
                      {value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability & languages */}
            <div className="card-glow rounded-xl p-5">
              <p className="text-slate-400 text-xs font-mono uppercase tracking-[0.15em] mb-3">
                {t.contact.availabilityTitle}
              </p>
              <ul className="space-y-2.5">
                {t.contact.availability.map(({ label, value }) => (
                  <li key={label} className="flex gap-3 text-sm">
                    <span className="text-cyan-400 flex-shrink-0" aria-hidden="true">▸</span>
                    <span className="text-slate-400 leading-relaxed">
                      <span className="text-slate-200 font-medium">{label}:</span>{' '}
                      {value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social */}
            <div className="flex gap-3 pt-2">
              <a
                href="https://github.com/Nol3"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-white/15 text-slate-400 hover:text-white rounded-lg text-sm transition-all duration-200"
              >
                <Github size={14} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/alejandro-cardenas-parejo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/[0.04] hover:bg-white/[0.07] border border-white/8 hover:border-white/15 text-slate-400 hover:text-white rounded-lg text-sm transition-all duration-200"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right — Form */}
          <div
            ref={rightRef}
            className={`reveal-right ${rightVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '160ms' }}
          >
            <div className="card-glow rounded-2xl p-8">
              {mailtoOpened ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4" role="status" aria-live="polite">
                  <div className="w-14 h-14 bg-blue-600/10 rounded-2xl flex items-center justify-center">
                    <Mail size={28} className="text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">{t.contact.mailtoTitle}</h4>
                    <p className="text-slate-400 text-sm">{t.contact.mailtoText}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setMailtoOpened(false)}
                    className="text-xs font-mono text-slate-400 hover:text-white transition-colors duration-200"
                  >
                    ← {t.contact.send}
                  </button>
                </div>
              ) : submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4" role="status" aria-live="polite">
                  <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center">
                    <CheckCircle size={28} className="text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-lg mb-1">{t.contact.successTitle}</h4>
                    <p className="text-slate-400 text-sm">
                      {t.contact.successText}
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-slate-400 text-xs mb-1.5 font-mono uppercase tracking-wider">
                        {t.contact.name}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={onChange}
                        required
                        placeholder={t.contact.namePlaceholder}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-slate-400 text-xs mb-1.5 font-mono uppercase tracking-wider">
                        {t.contact.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={onChange}
                        required
                        placeholder={t.contact.emailPlaceholder}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-slate-400 text-xs mb-1.5 font-mono uppercase tracking-wider">
                      {t.contact.subject}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={onChange}
                      required
                      placeholder={t.contact.subjectPlaceholder}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-slate-400 text-xs mb-1.5 font-mono uppercase tracking-wider">
                      {t.contact.message}
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={onChange}
                      required
                      rows={5}
                      placeholder={t.contact.messagePlaceholder}
                      className={`${INPUT_CLASS} resize-none`}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className={`w-full py-3 px-6 rounded-xl text-white text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
                      submitting
                        ? 'bg-blue-600/40 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-600 shadow-lg shadow-blue-500/20 hover:shadow-blue-400/25'
                    }`}
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        {t.contact.sending}
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        {t.contact.send}
                      </>
                    )}
                  </button>

                  {error && (
                    <div className="flex items-start gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-300 text-sm">
                      <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
