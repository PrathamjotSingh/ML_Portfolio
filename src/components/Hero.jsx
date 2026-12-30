import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download, MapPin } from 'lucide-react';
import { IDENTITY_PILLARS, PROFILE } from '../data/portfolioData';

const PILLAR_COLORS = {
  cobalt: { dot: 'bg-[#4565E8]', num: 'text-[#4565E8]' },
  orange: { dot: 'bg-[#F28B45]', num: 'text-[#F28B45]' },
  lime: { dot: 'bg-[#8FA026]', num: 'text-[#8FA026]' },
};

export default function Hero() {
  return (
    <section
      id="introduction"
      className="paper-grain relative overflow-x-clip bg-[#F5F1E8] pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="rule-b mb-8 flex flex-wrap items-center justify-between gap-4 pb-4 text-[11px] font-medium uppercase tracking-[0.18em] text-[#20232C]/70 sm:mb-10"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="tnum font-semibold text-[#4565E8]">01</span>
              <span>Introduction</span>
            </span>
            <span className="hidden text-[#20232C]/25 sm:inline">/</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#F28B45]" />
              {PROFILE.location}
            </span>
          </div>

          <div className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4565E8] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4565E8]" />
            </span>
            <span className="text-[#20232C]">{PROFILE.availability}</span>
          </div>
        </motion.div>

        {/* Main Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7 xl:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-4 font-serif text-lg italic text-[#20232C]/70 sm:text-xl">
                Portfolio Edition · {PROFILE.yearsSpan}
              </p>

              <h1 className="font-display text-[clamp(2.85rem,7.8vw,7.4rem)] font-bold uppercase leading-[0.89] tracking-[-0.04em] text-[#20232C]">
                <span className="block">{PROFILE.firstName}</span>
                <span className="mt-1 flex flex-wrap items-baseline gap-x-4">
                  <span className="text-[#4565E8]">SINGH</span>
                  <span className="text-[#20232C]">BHARAJ</span>
                </span>
              </h1>
            </motion.div>

            {/* Descriptor Row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14 }}
              className="rule-t rule-b my-8 flex flex-wrap items-center gap-x-4 gap-y-2 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#20232C] sm:my-10 sm:text-[13px]"
            >
              {PROFILE.descriptor.map((role, idx) => (
                <span key={role} className="inline-flex items-center gap-4">
                  <span>{role}</span>
                  {idx < PROFILE.descriptor.length - 1 && (
                    <span className="h-1.5 w-1.5 bg-[#F28B45]" aria-hidden="true" />
                  )}
                </span>
              ))}
            </motion.div>

            {/* Introduction Copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22 }}
              className="max-w-2xl text-[16.5px] leading-[1.7] text-[#20232C]/82 sm:text-[18.5px]"
            >
              {PROFILE.intro}
            </motion.p>

            {/* Actions & External Links */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4 sm:gap-5"
            >
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="group inline-flex items-center gap-2.5 bg-[#20232C] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:bg-[#4565E8]"
              >
                Contact Me
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="inline-flex items-center gap-2.5 border border-[#20232C]/30 bg-transparent px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#20232C] transition-colors hover:border-[#F28B45] hover:bg-[#F28B45] hover:text-[#20232C]"
              >
                <Download className="h-3.5 w-3.5" />
                Download Resume
              </a>

              <div className="flex items-center gap-5 pl-1 pt-1 sm:pt-0">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.16em] text-[#20232C]/80 hover:text-[#4565E8]"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-semibold uppercase tracking-[0.16em] text-[#20232C]/80 hover:text-[#4565E8]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Editorial Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:mx-0 lg:ml-auto xl:col-span-4"
          >
            <div className="relative">
              {/* Architectural offset accent block */}
              <div
                className="absolute -bottom-3 -right-3 h-full w-full border border-[#4565E8]/45 bg-[#C7D66B]/30 sm:-bottom-4 sm:-right-4"
                aria-hidden="true"
              />
              {/* Orange editorial top tab */}
              <div className="relative z-10 flex items-center justify-between bg-[#20232C] px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-[#F5F1E8]">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-[#F28B45]" />
                  Portrait · New Delhi
                </span>
                <span className="tnum text-[#C7D66B]">CGPA {PROFILE.cgpa}</span>
              </div>

              {/* Actual Suit & White Turban Portrait — centered full-torso framing */}
              <div className="relative z-10 overflow-hidden border border-[#20232C]/15 bg-[#EBE5D7]">
                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  className="block aspect-[4/5] w-full scale-[1.04] object-cover object-[50%_52%] transition-transform duration-700 hover:scale-[1.07]"
                  style={{ transformOrigin: '48% 38%' }}
                  loading="eager"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Three-Identity Editorial Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36 }}
          className="rule-t mt-16 grid grid-cols-1 gap-8 pt-10 md:grid-cols-3 lg:mt-20 lg:gap-10"
        >
          {IDENTITY_PILLARS.map((pillar) => {
            const colors = PILLAR_COLORS[pillar.accent];
            return (
              <div key={pillar.num} className="group flex flex-col gap-3">
                <div className="flex items-center gap-3">
                  <span className={`inline-block h-2 w-2 ${colors.dot}`} />
                  <span className={`tnum font-display text-xs font-bold tracking-[0.18em] ${colors.num}`}>
                    {pillar.num}
                  </span>
                  <h3 className="font-display text-base font-bold uppercase tracking-[0.06em] text-[#20232C]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="pl-5 text-sm leading-relaxed text-[#20232C]/72">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
