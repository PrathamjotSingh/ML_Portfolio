import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback silently if clipboard API is unavailable
    }
  };

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative border-t-4 border-[#4565E8] bg-[#20232C] pt-16 text-[#F5F1E8] sm:pt-24 lg:pt-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Eyebrow */}
        <div className="rule-b-light mb-10 flex flex-wrap items-center justify-between gap-4 pb-5">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-[#C7D66B]" />
            <span className="tnum font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#F5F1E8]/70">
              07 — Contact
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.18em] text-[#C7D66B]">
            {PROFILE.statusLabel} · {PROFILE.location}
          </span>
        </div>

        {/* Two-Column Editorial Split: Main Call-to-Action + Numbered Index */}
        <div className="grid grid-cols-1 gap-12 pb-16 lg:grid-cols-12 lg:gap-0">
          {/* Left Primary Contact Column */}
          <div className="flex flex-col justify-between lg:col-span-8 lg:pr-12">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-display text-[clamp(2.5rem,6.8vw,6.2rem)] font-bold uppercase leading-[0.92] tracking-[-0.035em]">
                <span className="block">Have an idea?</span>
                <span className="mt-1 block">
                  Let’s build{' '}
                  <span className="font-serif font-normal italic normal-case text-[#F28B45]">
                    something.
                  </span>
                </span>
              </h2>
            </motion.div>

            <div className="mt-10 lg:mt-14">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F1E8]/50">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="editorial-link break-all font-display text-xl font-medium tracking-[-0.015em] text-[#F5F1E8] hover:text-[#C7D66B] sm:text-3xl"
                >
                  <Mail className="h-6 w-6 shrink-0 text-[#4565E8]" />
                  {PROFILE.email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-[#F5F1E8]/22 px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F5F1E8]/80 transition-colors hover:border-[#C7D66B] hover:text-[#C7D66B]"
                  aria-label="Copy email address"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#C7D66B]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F5F1E8]/68 sm:text-[15px]">
                Always happy to talk about AI/ML internships, product collaborations, creative web projects, or interesting ideas worth building together.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F5F1E8]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:border-[#4565E8] hover:bg-[#4565E8]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F5F1E8]/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:border-[#F28B45] hover:bg-[#F28B45] hover:text-[#20232C]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download={PROFILE.resumeFileName}
                  className="inline-flex items-center gap-2 bg-[#C7D66B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#20232C] transition-colors hover:bg-[#F5F1E8]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>
              </div>
            </div>
          </div>

          {/* Right Swiss Editorial Index Column */}
          <div className="border-t border-[#F5F1E8]/16 pt-10 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F5F1E8]/50">
              Index
            </p>
            <nav aria-label="Footer section index" className="flex flex-col">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className="rule-b-light group flex items-baseline justify-between py-3.5 transition-all duration-200 hover:pl-3"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="tnum font-display text-xs font-semibold text-[#F28B45] transition-colors group-hover:text-[#C7D66B]">
                      {item.num}
                    </span>
                    <span className="font-display text-sm font-medium uppercase tracking-[0.1em] text-[#F5F1E8]/80 transition-colors group-hover:text-[#F5F1E8]">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#F5F1E8]/30 transition-colors group-hover:text-[#C7D66B]" />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Inverted High-Contrast Bottom Bar */}
      <div className="border-t border-[#F5F1E8]/16 bg-[#15171D]">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-5 py-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#F5F1E8]/60">
            <span className="font-display font-semibold uppercase tracking-[0.14em] text-[#F5F1E8]">
              Prathamjot Singh Bharaj
            </span>
            <span className="hidden sm:inline">·</span>
            <span>© {new Date().getFullYear()}</span>
            <span className="hidden sm:inline">·</span>
            <span className="font-serif italic text-[#F5F1E8]/72">
              Designed & built with curiosity in New Delhi.
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 self-start text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F1E8]/80 transition-colors hover:text-[#C7D66B] sm:self-auto"
          >
            Back to top
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[#F5F1E8]/25 transition-colors group-hover:border-[#C7D66B] group-hover:bg-[#C7D66B] group-hover:text-[#20232C]">
              <ArrowUp className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
