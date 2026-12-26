import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactAndFooterProps {
  onOpenResume: () => void;
}

export function ContactAndFooter({ onOpenResume }: ContactAndFooterProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const formattedBody = `Hi Sakshi,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}${
    senderEmail.trim() ? `\n${senderEmail.trim()}` : ''
  }`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message before continuing.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);

    const subject = encodeURIComponent(`Portfolio inquiry from ${name.trim()}`);
    const body = encodeURIComponent(formattedBody);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <>
      <section id="contact" className="border-t border-[#E4E4E7] bg-[#FAFAFA] py-20 md:py-24">
        <div className="mx-auto max-w-[1200px] px-6 md:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#09090B] md:text-4xl">
                  06. Get in Touch
                </h2>
                <p className="text-base leading-relaxed text-[#52525B]">
                  Interested in software engineering internships, backend or full-stack roles, or collaborating on data and API projects. Reach out directly or compose an email draft here.
                </p>
              </div>

              <div className="divide-y divide-[#E4E4E7] border-t border-b border-[#E4E4E7]">
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-[#52525B]" aria-hidden="true" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="truncate text-sm font-medium text-[#09090B] hover:text-[#2563EB] transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-white px-3 py-1.5 text-xs font-medium text-[#09090B] whitespace-nowrap shrink-0 hover:border-[#09090B] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#52525B]" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 py-4">
                  <Phone className="h-4 w-4 shrink-0 text-[#52525B]" aria-hidden="true" />
                  <a
                    href={PROFILE.phoneHref}
                    className="font-mono text-sm text-[#09090B] tabular-nums hover:text-[#2563EB] transition-colors"
                  >
                    {PROFILE.phoneDisplay}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-6 py-4 text-sm font-medium text-[#09090B]">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1 hover:text-[#2563EB] transition-colors cursor-pointer"
                  >
                    Resume PDF
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#E4E4E7] bg-white p-6 md:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#09090B]">
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (error) setError('');
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="Alex Rivera"
                      className="w-full min-h-[44px] rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#09090B]">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (error) setError('');
                        if (submitted) setSubmitted(false);
                      }}
                      placeholder="alex@company.com"
                      className="w-full min-h-[44px] rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#09090B]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError('');
                      if (submitted) setSubmitted(false);
                    }}
                    placeholder="Share details about the role, team, or project you'd like to discuss."
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#FAFAFA] px-3.5 py-2.5 text-sm leading-relaxed text-[#09090B] placeholder:text-[#A1A1AA] focus:border-[#2563EB] focus:bg-white focus:outline-none transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                    {error}
                  </p>
                )}

                {submitted && !error && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#F4F4F5] px-4 py-3 text-xs text-[#09090B]">
                    <span>Your email client has been opened with this draft.</span>
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline cursor-pointer"
                    >
                      {copiedDraft ? 'Draft copied' : 'Copy message text'}
                    </button>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <p className="text-xs text-[#71717A]">
                    Opens your default email client addressed to {PROFILE.email}.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#09090B] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 hover:bg-[#2563EB] transition-colors duration-200 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    Draft Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E4E4E7] bg-white py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center md:px-8">
          <p className="text-sm text-[#52525B]">
            <span className="font-display font-semibold text-[#09090B]">{PROFILE.name}</span>
            <span aria-hidden="true" className="mx-2 text-[#D4D4D8]">·</span>
            B.Tech. Computer Science Engineering
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#52525B]">
            <a href="#projects" className="hover:text-[#09090B] transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-[#09090B] transition-colors">
              Experience
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-[#09090B] transition-colors">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#09090B] transition-colors">
              LinkedIn
            </a>
            <a href="#top" className="hover:text-[#09090B] transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
