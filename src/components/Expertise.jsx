import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { EXPERTISE_GROUPS } from '../data/portfolioData';

const ACCENT_DOT = {
  cobalt: 'bg-[#4565E8]',
  orange: 'bg-[#F28B45]',
  lime: 'bg-[#8FA026]',
};

const ACCENT_NUM = {
  cobalt: 'text-[#4565E8]',
  orange: 'text-[#D66A22]',
  lime: 'text-[#6A7815]',
};

export default function Expertise() {
  const [hoveredSkill, setHoveredSkill] = useState(null);

  return (
    <section
      id="expertise"
      className="relative bg-[#EBE5D7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="04"
          eyebrow="Expertise"
          title="Tools &"
          italicWord="Disciplines."
          accent="cobalt"
          subtitle="A focused snapshot of the languages, ML workflows, web frameworks, and creative tools I actively build and experiment with."
        />

        <div className="mt-8">
          {EXPERTISE_GROUPS.map((group, idx) => (
            <motion.div
              key={group.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05 }}
              className="rule-b group grid grid-cols-1 gap-6 py-10 transition-colors lg:grid-cols-12 lg:gap-10 lg:py-12"
            >
              {/* Left Index & Title */}
              <div className="lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span className={`inline-block h-2 w-2 ${ACCENT_DOT[group.accent]}`} />
                  <span className={`tnum font-display text-xs font-bold tracking-[0.2em] ${ACCENT_NUM[group.accent]}`}>
                    {group.num}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#20232C] sm:text-3xl">
                  {group.title}
                </h3>
                <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#20232C]/68">
                  {group.note}
                </p>
              </div>

              {/* Right Typographic Skill Ledger (No cluttered icon grid) */}
              <div className="flex flex-wrap items-center gap-x-3 gap-y-3 lg:col-span-8 lg:pl-6">
                {group.skills.map((skill) => {
                  const isHovered = hoveredSkill === skill;
                  return (
                    <span
                      key={skill}
                      onMouseEnter={() => setHoveredSkill(skill)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`inline-flex cursor-default items-center border px-4 py-2.5 font-display text-sm font-medium tracking-[-0.01em] transition-all duration-200 sm:text-[15.5px] ${
                        isHovered
                          ? 'border-[#20232C] bg-[#20232C] text-[#F5F1E8] -translate-y-0.5'
                          : 'border-[#20232C]/18 bg-[#F5F1E8]/80 text-[#20232C]'
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Honest craft footnote */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.15em] text-[#20232C]/55">
          <span>Always learning through real builds & iteration</span>
          <span>Foundations first · Product polish always</span>
        </div>
      </div>
    </section>
  );
}
