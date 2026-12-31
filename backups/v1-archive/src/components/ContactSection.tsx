import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, Github, ArrowUpRight, Copy, Check } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { CommunicationSeal } from './CommunicationSeal';

export const ContactSection: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONTENT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="archive-rule mb-16 sm:mb-20" aria-hidden="true" />

        <div className="chola-frame border border-bronze/65 manuscript-surface palm-leaf-lines p-7 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Seal monogram & identity */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 flex flex-col items-center lg:items-start gap-5"
            >
              <CommunicationSeal />
              <div className="text-center lg:text-left">
                <p className="font-serif text-[24px] text-ivory">{CONTACT_CONTENT.name}</p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-ivory-dim max-w-[260px] leading-relaxed">
                  {CONTACT_CONTENT.role}
                </p>
              </div>
            </motion.div>

            {/* Right: Direct contact ledger */}
            <div className="lg:col-span-8">
              <SectionHeading
                number={CONTACT_CONTENT.sectionNumber}
                eyebrow={CONTACT_CONTENT.eyebrow}
                title={CONTACT_CONTENT.title}
                subtitle={CONTACT_CONTENT.subtitle}
              />

              <div className="mt-10 border-t border-bronze-line/75 divide-y divide-bronze-line/60">
                {/* Email */}
                <div className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6">
                  <div className="flex items-start gap-4">
                    <Mail className="w-4 h-4 text-sandstone mt-1.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_CONTENT.email}`}
                        className="mt-1 inline-block font-serif text-[22px] sm:text-[26px] text-ivory hover:text-parchment transition-colors break-all"
                      >
                        {CONTACT_CONTENT.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pl-8 sm:pl-0 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[40px] items-center gap-1.5 px-3.5 py-2 border border-bronze-line text-[12px] text-ivory-muted hover:border-bronze hover:text-parchment transition-colors"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-parchment" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${CONTACT_CONTENT.email}`}
                      className="inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 border border-bronze bg-bronze text-charcoal-deep text-[12px] font-medium hover:bg-parchment hover:border-parchment transition-colors"
                    >
                      <span>Write</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href={CONTACT_CONTENT.phoneHref}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6"
                >
                  <div className="flex items-start gap-4">
                    <Phone className="w-4 h-4 text-sandstone mt-1.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                        Phone
                      </p>
                      <p className="mt-1 font-serif text-[22px] sm:text-[26px] text-ivory group-hover:text-parchment transition-colors tabular-nums">
                        {CONTACT_CONTENT.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="pl-8 sm:pl-0 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-sandstone group-hover:text-parchment transition-colors shrink-0">
                    <span>Call</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>

                {/* GitHub */}
                <a
                  href={CONTACT_CONTENT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6"
                >
                  <div className="flex items-start gap-4">
                    <Github className="w-4 h-4 text-sandstone mt-1.5 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-ivory-dim">
                        GitHub
                      </p>
                      <p className="mt-1 font-serif text-[22px] sm:text-[26px] text-ivory group-hover:text-parchment transition-colors break-all">
                        {CONTACT_CONTENT.githubHandle}
                      </p>
                    </div>
                  </div>
                  <span className="pl-8 sm:pl-0 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-sandstone group-hover:text-parchment transition-colors shrink-0">
                    <span>Open Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
