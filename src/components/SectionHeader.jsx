import { motion } from 'framer-motion';

const ACCENT_MAP = {
  cobalt: 'text-[#4565E8]',
  orange: 'text-[#F28B45]',
  lime: 'text-[#C7D66B]',
};

const BG_ACCENT_MAP = {
  cobalt: 'bg-[#4565E8]',
  orange: 'bg-[#F28B45]',
  lime: 'bg-[#C7D66B]',
};

export default function SectionHeader({
  number,
  eyebrow,
  title,
  italicWord,
  subtitle,
  dark = false,
  accent = 'cobalt',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`pb-10 lg:pb-14 ${dark ? 'rule-b-light' : 'rule-b'}`}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className={`inline-block h-2 w-2 ${BG_ACCENT_MAP[accent] || BG_ACCENT_MAP.cobalt}`} />
          <span
            className={`tnum font-display text-xs font-semibold uppercase tracking-[0.22em] ${
              dark ? 'text-[#F5F1E8]/70' : 'text-[#20232C]/70'
            }`}
          >
            {number} — {eyebrow}
          </span>
        </div>
        <span
          className={`hidden text-[11px] uppercase tracking-[0.18em] sm:block ${
            dark ? 'text-[#F5F1E8]/40' : 'text-[#20232C]/40'
          }`}
        >
          PSB / Folio
        </span>
      </div>

      <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h2
            className={`font-display text-[clamp(2.4rem,6vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] ${
              dark ? 'text-[#F5F1E8]' : 'text-[#20232C]'
            }`}
          >
            {title}{' '}
            {italicWord && (
              <span
                className={`font-serif font-normal italic normal-case tracking-[-0.01em] ${
                  ACCENT_MAP[accent] || ACCENT_MAP.cobalt
                }`}
              >
                {italicWord}
              </span>
            )}
          </h2>
        </div>

        {subtitle && (
          <div className="lg:col-span-4 lg:pb-2">
            <p
              className={`max-w-md text-sm leading-relaxed sm:text-[15px] ${
                dark ? 'text-[#F5F1E8]/72' : 'text-[#20232C]/72'
              }`}
            >
              {subtitle}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
