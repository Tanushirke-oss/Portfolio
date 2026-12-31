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
      // Clipboard API may be restricted in some environments; mailto link remains primary.
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="engraved-rule mb-20 sm:mb-24" aria-hidden="true" />

        <div className="plate-corners border border-gold-line/70 bg-stone-900/60 p-7 sm:p-12 lg:p-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left column: communication seal */}
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-4 flex flex-col items-center lg:items-start gap-5"
            >
              <CommunicationSeal />
              <div className="text-center lg:text-left">
                <p className="font-serif text-xl text-ivory">{CONTACT_CONTENT.name}</p>
                <p className="mt-1 font-mono text-[10px] tracking-[0.16em] uppercase text-ivory-dim max-w-[260px] leading-relaxed">
                  {CONTACT_CONTENT.role}
                </p>
              </div>
            </motion.div>

            {/* Right column: direct engraved channels */}
            <div className="lg:col-span-8">
              <SectionHeading
                eyebrow={CONTACT_CONTENT.eyebrow}
                title={CONTACT_CONTENT.title}
                subtitle="For project conversations, collaborations or a simple hello, send me a message."
              />

              <div className="mt-10 border-t border-gold-line/60">
                {/* Email */}
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 10 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-gold-line/45 hover:border-gold/60 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <Mail className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={1.6} />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-dim">
                        Electronic Mail
                      </p>
                      <a
                        href={`mailto:${CONTACT_CONTENT.email}`}
                        className="mt-1 inline-block font-serif text-xl sm:text-2xl text-ivory hover:text-gold-soft transition-colors break-all"
                      >
                        {CONTACT_CONTENT.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-2 border border-gold-line/70 font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-muted hover:border-gold hover:text-gold-soft transition-colors"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-gold" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${CONTACT_CONTENT.email}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 border border-gold/55 text-gold-soft font-mono text-[10px] uppercase tracking-[0.16em] hover:bg-gold hover:text-obsidian transition-colors"
                    >
                      <span>Write</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.a
                  href={CONTACT_CONTENT.phoneHref}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.08 }}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-gold-line/45 hover:border-gold/60 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <Phone className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={1.6} />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-dim">
                        Telephone
                      </p>
                      <p className="mt-1 font-serif text-xl sm:text-2xl text-ivory group-hover:text-gold-soft transition-colors">
                        {CONTACT_CONTENT.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="pl-8 sm:pl-0 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-gold-soft/85 group-hover:text-gold transition-colors shrink-0">
                    <span>Call</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </motion.a>

                {/* GitHub */}
                <motion.a
                  href={CONTACT_CONTENT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 10 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-gold-line/45 hover:border-gold/60 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <Github className="w-4 h-4 text-gold mt-1 shrink-0" strokeWidth={1.6} />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-dim">
                        Code Repository
                      </p>
                      <p className="mt-1 font-serif text-xl sm:text-2xl text-ivory group-hover:text-gold-soft transition-colors break-all">
                        {CONTACT_CONTENT.githubHandle}
                      </p>
                    </div>
                  </div>
                  <span className="pl-8 sm:pl-0 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-gold-soft/85 group-hover:text-gold transition-colors shrink-0">
                    <span>Open Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
