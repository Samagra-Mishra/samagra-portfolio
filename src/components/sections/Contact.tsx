import { useRef, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROFILE } from '@/data/portfolio';

type Status = 'idle' | 'sending' | 'success' | 'error';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xnpvlqvq';
const MIN_FILL_TIME_MS = 3000;

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Email',
    value: PROFILE.email,
    href: `mailto:${PROFILE.email}?subject=Opportunity%20for%20Samagra%20Mishra`,
  },
  { icon: Linkedin, label: 'LinkedIn', value: 'Connect with me', href: PROFILE.linkedin },
  { icon: MapPin, label: 'Location', value: PROFILE.location, href: undefined },
];

export function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const mountedAt = useRef(Date.now());
  const submitted = useRef(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitted.current || status === 'sending') return;

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      subject: String(data.get('subject') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    if (!payload.name || !payload.email || !payload.subject || !payload.message) {
      setStatus('error');
      setErrorMessage('Please fill in every field before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    // Spam protection: hidden honeypot field plus a minimum fill time.
    const honeypot = String(data.get('_gotcha') ?? '').trim();
    const filledTooFast = Date.now() - mountedAt.current < MIN_FILL_TIME_MS;
    if (honeypot || filledTooFast) {
      setStatus('success');
      form.reset();
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
          _replyto: payload.email,
        }),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean } | null;

      if (response.ok && result?.ok) {
        submitted.current = true;
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMessage(
          response.status === 429
            ? 'Too many messages sent recently. Please try again a little later or email me directly.'
            : 'Something went wrong while sending your message. Please email me directly instead.',
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network problem — your message was not sent. Please check your connection and try again, or email me directly.');
    }
  }

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-navy-950/60 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20';

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/40 to-transparent"
      />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/[0.07] blur-3xl" />

      <div className="section-shell relative">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something Meaningful."
          description="Open to opportunities across Business Analysis, Business Operations, Data Analytics, Product Operations and Project Coordination."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact channels */}
          <Reveal className="flex flex-col gap-4">
            {CONTACT_LINKS.map((link) => {
              const inner = (
                <div className="glass flex items-center gap-4 rounded-2xl p-5 transition-all duration-300 group hover:-translate-y-0.5 hover:border-sky-400/30">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300 transition-transform group-hover:scale-110">
                    <link.icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-widest text-slate-500">{link.label}</p>
                    <p className="truncate text-sm font-semibold text-white">{link.value}</p>
                  </div>
                </div>
              );
              return link.href ? (
                <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={link.label}>{inner}</div>
              );
            })}

            <div className="glass mt-2 flex-1 rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-white">What happens next?</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-400">
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  Your message lands directly in my inbox.
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  I reply to every serious opportunity, usually within a day.
                </li>
                <li className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  Prefer email? Use the link above — it opens a pre-addressed draft.
                </li>
              </ul>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-7 sm:p-8" noValidate>
              {/* Honeypot: invisible to humans, tempting to spam bots */}
              <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden opacity-0">
                <label htmlFor="contact-gotcha">Leave this field empty</label>
                <input id="contact-gotcha" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Name
                  </label>
                  <input id="contact-name" name="name" type="text" required maxLength={120} placeholder="Your full name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Email
                  </label>
                  <input id="contact-email" name="email" type="email" required maxLength={200} placeholder="you@company.com" className={inputClass} />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-subject" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Subject
                </label>
                <input id="contact-subject" name="subject" type="text" required maxLength={200} placeholder="What would you like to discuss?" className={inputClass} />
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-xs font-semibold uppercase tracking-widest text-slate-400">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  minLength={10}
                  maxLength={5000}
                  rows={5}
                  placeholder="Tell me about the role, project or opportunity…"
                  className={`${inputClass} resize-y`}
                />
              </div>

              {status === 'success' && (
                <p className="mt-5 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 text-sm font-medium text-emerald-300">
                  <CheckCircle2 className="h-4 w-4" />
                  Message sent. Thank you — I will get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-5 flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-400/10 px-4 py-3 text-sm font-medium text-rose-300">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-sky-500/25 transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
