import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { EDUCATION } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field in fieldErrors) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    const nextErrors: FieldErrors = {};

    if (!trimmedName) {
      nextErrors.name = 'Please enter your name.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please enter a message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      return;
    }

    setFieldErrors({});
    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject || 'Portfolio Inquiry',
      message: trimmedMessage,
    });
    setForm(INITIAL_FORM);
  };

  const formattedMessage = submittedData
    ? `From: ${submittedData.name} (${submittedData.email})\nSubject: ${submittedData.subject}\n\n${submittedData.message}`
    : '';

  const handleCopySummary = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedData
    ? `mailto:?subject=${encodeURIComponent(submittedData.subject)}&body=${encodeURIComponent(formattedMessage)}`
    : '#';

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          title="Contact Information"
          subtitle="Connect regarding academic collaborations, internships, or web development projects."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact details & Social Links */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0d16] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-medium text-[#8d95b0]">Academic Institution</p>
                <div className="mt-2 flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8b80ff]" aria-hidden="true" />
                  <div>
                    <p className="font-display text-base font-medium text-white">
                      {EDUCATION.institution}, {EDUCATION.location}
                    </p>
                    <p className="mt-1 text-sm text-[#9ca4bf]">
                      {EDUCATION.degree} · Class of{' '}
                      <span className="tabular-nums">{EDUCATION.expectedGraduation}</span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="text-xs font-medium text-[#8d95b0]">Social Profiles</p>
                <div className="mt-3 flex flex-col gap-3">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-center justify-between rounded-xl border border-white/10 bg-[#101322] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#7c5cff]/50 hover:bg-[#13182b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
                  >
                    <span className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-[#a78bfa]" aria-hidden="true" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#8d95b0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-11 items-center justify-between rounded-xl border border-white/10 bg-[#101322] px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#60a5fa]/50 hover:bg-[#13182b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#8d95b0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#8d95b0]">
              Open to academic project collaborations, software internships, and AI/ML learning opportunities.
            </p>
          </div>

          {/* Interactive Contact Form */}
          <div className="no-print rounded-2xl border border-white/10 bg-[#0b0d16] p-6 sm:p-8 lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-white">Send a Message</h3>
            <p className="mt-1 text-sm text-[#9ca4bf]">
              Compose an inquiry below to copy or open in your email client.
            </p>

            {submittedData ? (
              <div className="mt-6 rounded-xl border border-[#7c5cff]/35 bg-[#111428] p-6">
                <div className="flex items-center gap-2.5 text-white">
                  <Check className="h-5 w-5 text-[#60a5fa]" aria-hidden="true" />
                  <h4 className="font-display text-base font-semibold">
                    Message Prepared
                  </h4>
                </div>
                <p className="mt-2 text-sm text-[#b2b9d0]">
                  Thank you, <span className="font-medium text-white">{submittedData.name}</span>.
                  Your inquiry is ready to copy or open in your mail application.
                </p>

                <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-lg border border-white/10 bg-[#070912] p-4 font-sans text-xs leading-relaxed text-[#cbd2e6]">
                  {formattedMessage}
                </pre>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 bg-[#0b0d16] px-4 py-2 text-xs font-medium text-white transition-colors hover:border-white/30 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#60a5fa]" aria-hidden="true" />
                        <span>Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#a78bfa]" aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>

                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-xs font-medium text-white gradient-accent-bg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open in Email App</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedData(null)}
                    className="inline-flex min-h-10 items-center rounded-lg px-4 py-2 text-xs font-medium text-[#a3aac2] transition-colors hover:text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#b2b9d0]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      className={`mt-1.5 w-full rounded-lg border bg-[#06070c] px-3.5 py-2.5 text-sm text-white placeholder-[#7c85a6] transition-colors focus:outline-none ${
                        fieldErrors.name
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/12 focus:border-[#7c5cff]'
                      }`}
                      required
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" role="alert" className="mt-1 text-xs text-rose-400">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#b2b9d0]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      className={`mt-1.5 w-full rounded-lg border bg-[#06070c] px-3.5 py-2.5 text-sm text-white placeholder-[#7c85a6] transition-colors focus:outline-none ${
                        fieldErrors.email
                          ? 'border-rose-400/70 focus:border-rose-400'
                          : 'border-white/12 focus:border-[#7c5cff]'
                      }`}
                      required
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-error" role="alert" className="mt-1 text-xs text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#b2b9d0]"
                  >
                    Subject <span className="text-[#7c85a6]">(Optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    placeholder="Project collaboration or inquiry"
                    className="mt-1.5 w-full rounded-lg border border-white/12 bg-[#06070c] px-3.5 py-2.5 text-sm text-white placeholder-[#7c85a6] transition-colors focus:border-[#7c5cff] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#b2b9d0]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Write your message here..."
                    aria-invalid={Boolean(fieldErrors.message)}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    className={`mt-1.5 w-full rounded-lg border bg-[#06070c] px-3.5 py-2.5 text-sm text-white placeholder-[#7c85a6] transition-colors focus:outline-none ${
                      fieldErrors.message
                        ? 'border-rose-400/70 focus:border-rose-400'
                        : 'border-white/12 focus:border-[#7c5cff]'
                    }`}
                    required
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" role="alert" className="mt-1 text-xs text-rose-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-6 py-3 text-sm font-medium text-white gradient-accent-bg transition-transform duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7c5cff]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
