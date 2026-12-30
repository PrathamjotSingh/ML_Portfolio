import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Users } from 'lucide-react';
import SectionHeader from './SectionHeader';
import {
  FEATURED_LEADERSHIP,
  LEADERSHIP_ROLES,
  RECOGNITIONS,
} from '../data/portfolioData';

const REC_ACCENT = {
  cobalt: 'bg-[#4565E8]',
  orange: 'bg-[#F28B45]',
  lime: 'bg-[#C7D66B]',
};

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="relative bg-[#F5F1E8] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="05"
          eyebrow="Leadership & Recognition"
          title="Community &"
          italicWord="Impact."
          accent="orange"
          subtitle="Beyond coursework and code — building student ecosystems, shaping visual identities, and earning recognition across IEEE and national hackathons."
        />

        {/* Spotlight Feature: Vice Chairperson — IEEE GTBIT SB */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 overflow-hidden bg-[#4565E8] text-[#F5F1E8] lg:grid-cols-12"
        >
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-8 lg:p-12">
            <div>
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-2 bg-[#20232C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C7D66B]">
                  <Users className="h-3.5 w-3.5" />
                  Primary Leadership Role
                </span>
                <span className="tnum text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1E8]/80">
                  {FEATURED_LEADERSHIP.period}
                </span>
              </div>

              <h3 className="font-display text-3xl font-bold tracking-[-0.03em] sm:text-5xl">
                {FEATURED_LEADERSHIP.role}
              </h3>
              <p className="mt-1 font-serif text-xl italic text-[#F5F1E8]/90 sm:text-2xl">
                {FEATURED_LEADERSHIP.org}
              </p>

              <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[#F5F1E8]/88 sm:text-base">
                {FEATURED_LEADERSHIP.summary}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {FEATURED_LEADERSHIP.highlights.map((h) => (
                <span
                  key={h}
                  className="border border-[#F5F1E8]/35 bg-[#F5F1E8]/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5F1E8]"
                >
                  {h}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start justify-between border-t border-[#F5F1E8]/20 bg-[#20232C] p-7 sm:p-10 lg:col-span-4 lg:border-l lg:border-t-0 lg:p-12">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F28B45]">
              Community Scale
            </span>
            <div className="my-6 lg:my-0">
              <p className="tnum font-display text-[clamp(4rem,8vw,6.2rem)] font-bold leading-none tracking-[-0.04em] text-[#C7D66B]">
                {FEATURED_LEADERSHIP.communityMetric}
              </p>
              <p className="mt-2 font-serif text-lg italic text-[#F5F1E8]/82">
                {FEATURED_LEADERSHIP.communityLabel}
              </p>
            </div>
            <p className="text-xs leading-relaxed text-[#F5F1E8]/62">
              Coordinating technical workshops, flagship campus events, creative direction, and cross-branch collaborations.
            </p>
          </div>
        </motion.div>

        {/* Two Clearly Separated Editorial Columns: Roles & Recognition */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Leadership & Community Roles */}
          <div className="lg:col-span-7">
            <div className="rule-b mb-2 flex items-center justify-between pb-4">
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-[#20232C]">
                Leadership & Community Roles
              </h4>
              <span className="tnum text-[11px] text-[#20232C]/45">
                0{LEADERSHIP_ROLES.length} entries
              </span>
            </div>

            <div>
              {LEADERSHIP_ROLES.map((item, idx) => (
                <motion.div
                  key={`${item.role}-${item.org}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  className="rule-b group py-6 transition-all duration-300 hover:bg-[#20232C] hover:px-5 hover:text-[#F5F1E8]"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h5 className="font-display text-lg font-bold tracking-[-0.015em] text-[#20232C] transition-colors group-hover:text-[#F5F1E8] sm:text-xl">
                      {item.role}
                    </h5>
                    <span className="tnum text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4565E8] transition-colors group-hover:text-[#C7D66B]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-serif text-sm italic text-[#20232C]/70 transition-colors group-hover:text-[#F28B45] sm:text-[15px]">
                    {item.org}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#20232C]/74 transition-colors group-hover:text-[#F5F1E8]/80">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Honours & Recognition */}
          <div className="lg:col-span-5">
            <div className="rule-b mb-2 flex items-center justify-between pb-4">
              <h4 className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#20232C]">
                <Award className="h-3.5 w-3.5 text-[#F28B45]" />
                Honours & Recognition
              </h4>
              <span className="tnum text-[11px] text-[#20232C]/45">
                0{RECOGNITIONS.length} awards
              </span>
            </div>

            <div className="space-y-4 pt-4">
              {RECOGNITIONS.map((rec, idx) => (
                <motion.div
                  key={rec.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="relative border border-[#20232C]/14 bg-[#EBE5D7]/60 p-5 pl-6 transition-colors hover:border-[#20232C]/35 hover:bg-[#EBE5D7]"
                >
                  <span
                    className={`absolute inset-y-0 left-0 w-1 ${REC_ACCENT[rec.accent]}`}
                    aria-hidden="true"
                  />
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#20232C]/55">
                    {rec.context}
                  </p>
                  <h5 className="mt-1 font-display text-base font-bold leading-snug text-[#20232C] sm:text-lg">
                    {rec.title}
                  </h5>
                  <p className="mt-2 text-xs leading-relaxed text-[#20232C]/74 sm:text-[13.5px]">
                    {rec.detail}
                  </p>
                  {rec.link && (
                    <a
                      href={rec.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link mt-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4565E8]"
                    >
                      {rec.linkLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
