import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { BEYOND_NOTES } from '../data/portfolioData';

export default function Beyond() {
  return (
    <section
      id="beyond"
      className="paper-grain relative bg-[#EBE5D7] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="06"
          eyebrow="Beyond the Screen"
          title="How I"
          italicWord="Think."
          accent="orange"
          subtitle="A quieter note on the curiosity, habits, and creative perspective behind the projects."
        />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Personal Statement */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <blockquote className="font-serif text-[clamp(1.65rem,3vw,2.6rem)] italic leading-[1.35] text-[#20232C]">
              “I’ve always enjoyed exploring the space between technology and creativity. Whether I’m experimenting with a machine learning model, designing an interface or working with a team to bring an idea to life, I enjoy the process of turning curiosity into something meaningful.”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="h-2.5 w-2.5 bg-[#4565E8]" />
              <span className="h-2.5 w-2.5 bg-[#F28B45]" />
              <span className="h-2.5 w-2.5 bg-[#C7D66B]" />
              <span className="ml-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#20232C]/65">
                New Delhi · Builder · Designer · Student Leader
              </span>
            </div>

            <div className="rule-t mt-10 grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4565E8]">
                  Drawn To
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#20232C]/76">
                  Emerging technologies, practical AI systems, human-centred interfaces, and clean visual storytelling.
                </p>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#C86420]">
                  Working Style
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#20232C]/76">
                  Hands-on experimentation, collaborative ownership, rapid prototyping, and sweating the details people feel.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Five Relaxed Numbered Reflections */}
          <div className="lg:col-span-6">
            {BEYOND_NOTES.map((note, idx) => (
              <motion.div
                key={note.num}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rule-b grid grid-cols-12 gap-4 py-6 first:pt-0"
              >
                <span className="tnum col-span-2 font-display text-sm font-bold text-[#F28B45] sm:col-span-1">
                  {note.num}
                </span>
                <div className="col-span-10 sm:col-span-11">
                  <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-[#20232C]">
                    {note.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#20232C]/74">
                    {note.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
