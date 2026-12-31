import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Mail, Phone, Github, ArrowUpRight, Copy, Check } from 'lucide-react';
import { CONTACT_CONTENT } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';
import { CommunicationSeal } from './CommunicationSeal';
import { LotusDivider } from './OrnamentMotifs';
import palmLeafImg from '../assets/images/palm_leaf_parchment_1798744702904.jpg';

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
    <section
      id="contact"
      className="relative py-24 sm:py-32 bg-sand text-kajal border-t border-brass-line scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <LotusDivider tone="light" className="mb-14 sm:mb-16" />

        <div className="relative overflow-hidden temple-frame border-2 border-brass bg-sand-light folio-shadow">
          <img
            src={palmLeafImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.16] mix-blend-multiply"
          />

          <div className="relative z-10 p-7 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-4 flex flex-col items-center lg:items-start gap-5"
            >
              <CommunicationSeal />
              <div className="text-center lg:text-left">
                <p className="font-serif text-[26px] font-semibold text-kajal">
                  {CONTACT_CONTENT.name}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-clay max-w-[260px] leading-relaxed">
                  {CONTACT_CONTENT.role}
                </p>
              </div>
            </motion.div>

            <div className="lg:col-span-8">
              <SectionHeading
                number={CONTACT_CONTENT.sectionNumber}
                eyebrow={CONTACT_CONTENT.eyebrow}
                title={CONTACT_CONTENT.title}
                subtitle={CONTACT_CONTENT.subtitle}
                tone="light"
              />

              <div className="mt-10 border-t border-brass divide-y divide-brass-line">
                {/* Email */}
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.48, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6"
                >
                  <div className="flex items-start gap-4">
                    <Mail className="w-4 h-4 text-sindoor mt-2 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_CONTENT.email}`}
                        className="mt-0.5 inline-block font-serif text-[24px] sm:text-[28px] font-semibold text-kajal hover:text-sindoor transition-colors break-all"
                      >
                        {CONTACT_CONTENT.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 pl-8 sm:pl-0 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[42px] items-center gap-1.5 px-3.5 py-2 border border-brass text-[12px] font-medium text-kajal hover:border-sindoor hover:text-sindoor transition-colors"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-sindoor" />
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
                      className="inline-flex min-h-[42px] items-center gap-1.5 px-4 py-2 border border-sindoor bg-sindoor text-ivory text-[12px] font-medium hover:bg-kajal hover:border-kajal transition-colors"
                    >
                      <span>Write</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>

                {/* Phone */}
                <motion.a
                  href={CONTACT_CONTENT.phoneHref}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6"
                >
                  <div className="flex items-start gap-4">
                    <Phone className="w-4 h-4 text-sindoor mt-2 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                        Phone
                      </p>
                      <p className="mt-0.5 font-serif text-[24px] sm:text-[28px] font-semibold text-kajal group-hover:text-sindoor transition-colors tabular-nums">
                        {CONTACT_CONTENT.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <span className="pl-8 sm:pl-0 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-sindoor font-medium shrink-0">
                    <span>Call</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </motion.a>

                {/* GitHub */}
                <motion.a
                  href={CONTACT_CONTENT.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.48, delay: 0.19, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6"
                >
                  <div className="flex items-start gap-4">
                    <Github className="w-4 h-4 text-sindoor mt-2 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-clay-muted">
                        GitHub
                      </p>
                      <p className="mt-0.5 font-serif text-[24px] sm:text-[28px] font-semibold text-kajal group-hover:text-sindoor transition-colors break-all">
                        {CONTACT_CONTENT.githubHandle}
                      </p>
                    </div>
                  </div>
                  <span className="pl-8 sm:pl-0 inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-sindoor font-medium shrink-0">
                    <span>Open Profile</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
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
