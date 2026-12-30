import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

const ACCENT_STYLES = {
  cobalt: {
    dot: 'bg-[#4565E8]',
    ring: 'ring-[#4565E8]/25',
    badge: 'bg-[#4565E8] text-[#F5F1E8]',
    text: 'text-[#4565E8]',
    border: 'hover:border-[#4565E8]/50',
  },
  orange: {
    dot: 'bg-[#F28B45]',
    ring: 'ring-[#F28B45]/30',
    badge: 'bg-[#F28B45] text-[#20232C]',
    text: 'text-[#C86420]',
    border: 'hover:border-[#F28B45]/60',
  },
  lime: {
    dot: 'bg-[#C7D66B]',
    ring: 'ring-[#C7D66B]/45',
    badge: 'bg-[#C7D66B] text-[#20232C]',
    text: 'text-[#6A7815]',
    border: 'hover:border-[#95A436]/60',
  },
};

export default function Journey() {
  const [expandedId, setExpandedId] = useState('leadership-now');

  return (
    <section
      id="journey"
      className="relative bg-[#EBE5D7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="02"
          eyebrow="My Journey"
          title="Career"
          italicWord="Trajectory."
          accent="orange"
          subtitle="A chronological record of how curiosity in computer science grew into applied AI/ML projects, creative direction, and student leadership."
        />

        {/* Editorial Vertical Timeline */}
        <div className="relative mt-12 lg:mt-16">
          {/* Thin architectural timeline spine */}
          <div
            className="absolute bottom-0 left-[11px] top-2 w-px bg-[#20232C]/20 lg:left-[26%]"
            aria-hidden="true"
          />

          <div className="space-y-2">
            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const style = ACCENT_STYLES[milestone.accent] || ACCENT_STYLES.cobalt;
              const isOpen = expandedId === milestone.id;

              return (
                <motion.article
                  key={milestone.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.55, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="relative grid grid-cols-1 gap-4 py-6 pl-10 lg:grid-cols-12 lg:gap-8 lg:py-8 lg:pl-0"
                >
                  {/* Timeline Node Square (Swiss geometric marker) */}
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : milestone.id)}
                    className={`absolute left-[5px] top-8 z-10 h-3.5 w-3.5 rotate-45 ring-4 transition-transform duration-300 lg:left-[calc(26%-7px)] lg:top-10 ${
                      style.dot
                    } ${style.ring} ${isOpen ? 'scale-125' : 'hover:scale-110'}`}
                    aria-label={`Toggle details for ${milestone.title}`}
                  />

                  {/* Left Date & Phase Column */}
                  <div className="lg:col-span-3 lg:pr-10 lg:text-right">
                    <p className="tnum font-display text-sm font-bold tracking-[0.04em] text-[#20232C] sm:text-base">
                      {milestone.period}
                    </p>
                    <p className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${style.text}`}>
                      {milestone.phase} · {milestone.tag}
                    </p>
                  </div>

                  {/* Right Content Card / Editorial Block */}
                  <div className="lg:col-span-9 lg:pl-10">
                    <div
                      onClick={() => setExpandedId(isOpen ? null : milestone.id)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setExpandedId(isOpen ? null : milestone.id);
                        }
                      }}
                      className={`group cursor-pointer border bg-[#F5F1E8]/85 p-5 transition-all duration-300 sm:p-7 ${
                        isOpen
                          ? 'border-[#20232C]/35 bg-[#F5F1E8]'
                          : `border-[#20232C]/12 ${style.border} hover:bg-[#F5F1E8]`
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="max-w-3xl">
                          <span className={`mb-3 inline-block px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${style.badge}`}>
                            {milestone.highlight}
                          </span>
                          <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#20232C] sm:text-2xl">
                            {milestone.title}
                          </h3>
                          <p className="mt-1 font-serif text-sm italic text-[#20232C]/70 sm:text-base">
                            {milestone.subtitle}
                          </p>
                        </div>

                        <ChevronDown
                          className={`mt-1 h-5 w-5 shrink-0 text-[#20232C]/50 transition-transform duration-300 ${
                            isOpen ? 'rotate-180 text-[#4565E8]' : 'group-hover:text-[#20232C]'
                          }`}
                        />
                      </div>

                      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#20232C]/78 sm:text-[15px]">
                        {milestone.description}
                      </p>

                      {isOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.25 }}
                          className="rule-t mt-5 grid grid-cols-1 gap-2.5 pt-4 sm:grid-cols-2"
                        >
                          {milestone.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#20232C]/80 sm:text-[13.5px]"
                            >
                              <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${style.dot}`} />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
