import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Layers, CheckCircle2 } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Lightbox from './Lightbox';
import { PROJECTS } from '../data/portfolioData';

function ProjectGallery({ project, dark = false, accentClass, onOpenLightbox }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeImg = project.images[activeIdx];

  return (
    <div className="flex flex-col gap-3">
      {/* Main Screenshot Stage */}
      <button
        type="button"
        onClick={() => onOpenLightbox(project, activeIdx)}
        className={`group relative block w-full overflow-hidden border text-left transition-all duration-300 ${
          dark
            ? 'border-[#F5F1E8]/18 bg-[#171A21] hover:border-[#C7D66B]/70'
            : 'border-[#20232C]/15 bg-[#EBE5D7] hover:border-[#4565E8]/60'
        }`}
        aria-label={`Enlarge ${project.title} ${activeImg.label} screenshot`}
      >
        {/* Minimal browser/editorial bar */}
        <div
          className={`flex items-center justify-between px-4 py-2 text-[10px] font-medium uppercase tracking-[0.18em] ${
            dark
              ? 'border-b border-[#F5F1E8]/12 bg-[#171A21] text-[#F5F1E8]/65'
              : 'border-b border-[#20232C]/12 bg-[#20232C] text-[#F5F1E8]/80'
          }`}
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F28B45]" />
            <span>{activeImg.label}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 opacity-75 transition-opacity group-hover:opacity-100">
            <Maximize2 className="h-3 w-3" />
            Expand
          </span>
        </div>

        <div className="overflow-hidden">
          <img
            key={activeImg.src}
            src={activeImg.src}
            alt={activeImg.caption}
            className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
            loading="lazy"
          />
        </div>
      </button>

      {/* Caption + Thumbnail Switcher */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <p
          className={`max-w-xl text-xs leading-relaxed sm:text-[13px] ${
            dark ? 'text-[#F5F1E8]/68' : 'text-[#20232C]/70'
          }`}
        >
          {activeImg.caption}
        </p>

        {project.images.length > 1 && (
          <div className="flex shrink-0 items-center gap-2">
            {project.images.map((img, i) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setActiveIdx(i)}
                className={`border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  activeIdx === i
                    ? `${accentClass} border-transparent`
                    : dark
                      ? 'border-[#F5F1E8]/20 text-[#F5F1E8]/65 hover:border-[#F5F1E8]/50 hover:text-[#F5F1E8]'
                      : 'border-[#20232C]/20 text-[#20232C]/65 hover:border-[#20232C] hover:text-[#20232C]'
                }`}
              >
                {String(i + 1).padStart(2, '0')} · {img.label.split(' ')[0]}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TechTags({ tech, dark = false }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <span
          key={t}
          className={`border px-2.5 py-1 text-[10.5px] font-medium uppercase tracking-[0.12em] ${
            dark
              ? 'border-[#F5F1E8]/20 text-[#F5F1E8]/80'
              : 'border-[#20232C]/18 text-[#20232C]/80'
          }`}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function ProjectLinks({ project, dark = false }) {
  return (
    <div className="flex flex-wrap items-center gap-4 pt-1">
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors ${
            dark
              ? 'bg-[#C7D66B] text-[#20232C] hover:bg-[#F5F1E8]'
              : 'bg-[#20232C] text-[#F5F1E8] hover:bg-[#4565E8]'
          }`}
        >
          Live Site
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`editorial-link text-[11px] font-semibold uppercase tracking-[0.15em] ${
            dark ? 'text-[#F5F1E8]/85 hover:text-[#C7D66B]' : 'text-[#20232C] hover:text-[#4565E8]'
          }`}
        >
          GitHub Repository
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
      {!project.liveUrl && !project.githubUrl && (
        <span
          className={`text-[10.5px] uppercase tracking-[0.16em] ${
            dark ? 'text-[#F5F1E8]/45' : 'text-[#20232C]/45'
          }`}
        >
          Source & demo links available on request
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  const [lightbox, setLightbox] = useState({ project: null, index: null });

  const finquest = PROJECTS.find((p) => p.id === 'finquest');
  const pitchpool = PROJECTS.find((p) => p.id === 'pitchpool');
  const smsGuard = PROJECTS.find((p) => p.id === 'sms-guard');
  const loanApproval = PROJECTS.find((p) => p.id === 'loan-approval');
  const agriguard = PROJECTS.find((p) => p.id === 'agriguard');
  const hindDiChadar = PROJECTS.find((p) => p.id === 'hind-di-chadar');

  const openLightbox = (project, index) => setLightbox({ project, index });
  const closeLightbox = () => setLightbox({ project: null, index: null });

  return (
    <section id="work" className="relative bg-[#F5F1E8] pt-20 sm:pt-28 lg:pt-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          number="03"
          eyebrow="Selected Work"
          title="Case"
          italicWord="Studies."
          accent="cobalt"
          subtitle="Six projects spanning AI/ML pipelines, FinTech products, cultural storytelling, and hackathon builds — showcasing real interfaces, honest metrics, and engineering craft."
        />

        {/* PROJECT 01 — FINQUEST.AI (Flagship) */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="py-14 lg:py-20"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Column */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="tnum font-display text-[clamp(3.2rem,6vw,5rem)] font-bold leading-none tracking-[-0.04em] text-[#F28B45]">
                  {finquest.number}
                </span>
                <span className="bg-[#F28B45]/18 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#B85413]">
                  Flagship · {finquest.year}
                </span>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#20232C]/55">
                  {finquest.category}
                </p>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#20232C] sm:text-5xl">
                  {finquest.title}
                </h3>
                <p className="mt-3 font-serif text-lg italic leading-snug text-[#20232C]/78 sm:text-xl">
                  {finquest.tagline}
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-[#20232C]/78">
                {finquest.description}
              </p>

              {/* Key Highlights Row */}
              <div className="rule-t rule-b grid grid-cols-3 gap-4 py-4">
                {finquest.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#20232C]/55">
                      {h.label}
                    </p>
                    <p className="mt-1 font-display text-xs font-bold text-[#20232C] sm:text-sm">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-[#20232C]/68">
                <strong className="font-semibold text-[#20232C]">Role & Contribution:</strong>{' '}
                {finquest.contribution}
              </p>

              <TechTags tech={finquest.tech} />
              <ProjectLinks project={finquest} />
            </div>

            {/* Interactive Real Screenshot Showcase */}
            <div className="lg:col-span-7">
              <ProjectGallery
                project={finquest}
                accentClass="bg-[#F28B45] text-[#20232C]"
                onOpenLightbox={openLightbox}
              />
            </div>
          </div>
        </motion.article>
      </div>

      {/* PROJECT 02 — SMS GUARD (Full-bleed Dark Charcoal Feature Band) */}
      <div className="bg-[#20232C] py-20 text-[#F5F1E8] sm:py-24 lg:py-28">
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy + Verified Metrics */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="tnum font-display text-[clamp(3.2rem,6vw,5rem)] font-bold leading-none tracking-[-0.04em] text-[#C7D66B]">
                  {smsGuard.number}
                </span>
                <span className="border border-[#C7D66B]/40 bg-[#C7D66B]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C7D66B]">
                  Deployed ML · {smsGuard.year}
                </span>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F5F1E8]/55">
                  {smsGuard.category}
                </p>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F5F1E8] sm:text-5xl">
                  {smsGuard.title}
                </h3>
                <p className="mt-3 font-serif text-lg italic leading-snug text-[#F5F1E8]/78 sm:text-xl">
                  {smsGuard.tagline}
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-[#F5F1E8]/76">
                {smsGuard.description}
              </p>

              {/* Verified Model Metrics Ledger */}
              <div className="grid grid-cols-2 gap-px bg-[#F5F1E8]/14 sm:grid-cols-3">
                {smsGuard.metrics.map((m, i) => (
                  <div key={m.label} className="bg-[#20232C] p-3.5 sm:p-4">
                    <p
                      className={`tnum font-display text-xl font-bold sm:text-2xl ${
                        i === 0
                          ? 'text-[#C7D66B]'
                          : i === 2
                            ? 'text-[#F28B45]'
                            : 'text-[#F5F1E8]'
                      }`}
                    >
                      {m.value}
                    </p>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.13em] text-[#F5F1E8]/55">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-[#F5F1E8]/68">
                <strong className="font-semibold text-[#F5F1E8]">Contribution:</strong>{' '}
                {smsGuard.contribution}
              </p>

              <TechTags tech={smsGuard.tech} dark />
              <ProjectLinks project={smsGuard} dark />
            </div>

            {/* Interactive Real Screenshot Showcase */}
            <div className="lg:col-span-7">
              <ProjectGallery
                project={smsGuard}
                dark
                accentClass="bg-[#C7D66B] text-[#20232C]"
                onOpenLightbox={openLightbox}
              />
            </div>
          </div>
        </motion.article>
      </div>

      {/* PROJECT 03 — PITCHPOOL (Placed below SMS Guard) */}
      <div className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28">
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rule-b py-14 lg:py-20"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Architectural Concept Pipeline (No Fabricated UI) */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <div className="relative overflow-hidden border border-[#20232C]/20 bg-[#20232C] p-6 text-[#F5F1E8] sm:p-9">
                <div className="rule-b-light flex flex-wrap items-center justify-between gap-3 pb-6">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-[#4565E8]" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C7D66B]">
                      {pitchpool.visualPlaceholder.badge}
                    </span>
                  </div>
                  <span className="tnum text-[11px] uppercase tracking-[0.16em] text-[#F5F1E8]/45">
                    VIHAAN 8.0 · DTU
                  </span>
                </div>

                <h4 className="mt-6 font-serif text-2xl italic text-[#F5F1E8] sm:text-3xl">
                  {pitchpool.visualPlaceholder.title}
                </h4>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {pitchpool.visualPlaceholder.stages.map((stage, i) => (
                    <div
                      key={stage.step}
                      className="border border-[#F5F1E8]/14 bg-[#F5F1E8]/[0.04] p-4 transition-colors hover:border-[#4565E8]/70"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`tnum font-display text-xs font-bold tracking-[0.2em] ${
                            i === 2
                              ? 'text-[#C7D66B]'
                              : i === 3
                                ? 'text-[#F28B45]'
                                : 'text-[#4565E8]'
                          }`}
                        >
                          STEP {stage.step}
                        </span>
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#F5F1E8]/30" />
                      </div>
                      <p className="mt-2 font-display text-base font-bold text-[#F5F1E8]">
                        {stage.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F1E8]/68">
                        {stage.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F5F1E8]/12 pt-4 text-[10.5px] uppercase tracking-[0.16em] text-[#F5F1E8]/50">
                  <span>Visual placeholder — screenshots pending</span>
                  <span className="text-[#C7D66B]">Min. Backing: ₹500</span>
                </div>
              </div>
            </div>

            {/* Editorial Copy Column */}
            <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="tnum font-display text-[clamp(3.2rem,6vw,5rem)] font-bold leading-none tracking-[-0.04em] text-[#4565E8]">
                  {pitchpool.number}
                </span>
                <span className="bg-[#4565E8]/12 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#4565E8]">
                  {pitchpool.year}
                </span>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#20232C]/55">
                  {pitchpool.category}
                </p>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#20232C] sm:text-5xl">
                  {pitchpool.title}
                </h3>
                <p className="mt-3 font-serif text-lg italic leading-snug text-[#20232C]/78 sm:text-xl">
                  {pitchpool.tagline}
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-[#20232C]/78">
                {pitchpool.description}
              </p>

              <div className="rule-t rule-b grid grid-cols-3 gap-4 py-4">
                {pitchpool.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#20232C]/55">
                      {h.label}
                    </p>
                    <p className="mt-1 font-display text-xs font-bold text-[#20232C] sm:text-sm">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-[#20232C]/68">
                <strong className="font-semibold text-[#20232C]">Technical Focus:</strong>{' '}
                {pitchpool.contribution}
              </p>

              <TechTags tech={pitchpool.tech} />
              <ProjectLinks project={pitchpool} />
            </div>
          </div>
        </motion.article>
        {/* Compact Two-Column Pair: 04 Loan Approval & 05 AgriGuard */}
        <div className="rule-b grid grid-cols-1 gap-8 py-14 md:grid-cols-2 lg:gap-10 lg:py-20">
          {[loanApproval, agriguard].map((proj, idx) => {
            const accentColor = idx === 0 ? 'text-[#4565E8]' : 'text-[#6A7815]';
            const badgeBg =
              idx === 0
                ? 'bg-[#4565E8]/12 text-[#4565E8]'
                : 'bg-[#C7D66B]/40 text-[#20232C]';
            return (
              <motion.article
                key={proj.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className="flex flex-col justify-between border border-[#20232C]/15 bg-[#EBE5D7]/60 p-6 transition-colors hover:border-[#20232C]/35 hover:bg-[#EBE5D7] sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className={`tnum font-display text-4xl font-bold leading-none ${accentColor}`}>
                      {proj.number}
                    </span>
                    <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${badgeBg}`}>
                      {proj.year}
                    </span>
                  </div>

                  <p className="mt-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#20232C]/55">
                    {proj.category}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold tracking-[-0.02em] text-[#20232C] sm:text-3xl">
                    {proj.title}
                  </h3>
                  <p className="mt-2 font-serif text-base italic text-[#20232C]/75">
                    {proj.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[#20232C]/76">
                    {proj.description}
                  </p>

                  {/* Highlight strip */}
                  <div className="rule-t mt-6 flex items-baseline justify-between gap-4 pt-4">
                    <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#20232C]/55">
                      {proj.stat.label}
                    </span>
                    <span className={`tnum font-display text-xl font-bold ${accentColor}`}>
                      {proj.stat.value}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4">
                  <TechTags tech={proj.tech} />
                  <ProjectLinks project={proj} />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* PROJECT 06 — HIND DI CHADAR (Digital Storytelling Showcase) */}
        <motion.article
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pt-14 lg:pt-20"
        >
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Screenshots First (Alternating rhythm) */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <ProjectGallery
                project={hindDiChadar}
                accentClass="bg-[#F28B45] text-[#20232C]"
                onOpenLightbox={openLightbox}
              />
            </div>

            {/* Editorial Copy Column */}
            <div className="order-1 flex flex-col gap-6 lg:order-2 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-4">
                <span className="tnum font-display text-[clamp(3.2rem,6vw,5rem)] font-bold leading-none tracking-[-0.04em] text-[#F28B45]">
                  {hindDiChadar.number}
                </span>
                <span className="bg-[#20232C] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C7D66B]">
                  Live Cultural WebApp · {hindDiChadar.year}
                </span>
              </div>

              <div>
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#20232C]/55">
                  {hindDiChadar.category}
                </p>
                <h3 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#20232C] sm:text-5xl">
                  {hindDiChadar.title}
                </h3>
                <p className="mt-3 font-serif text-lg italic leading-snug text-[#20232C]/78 sm:text-xl">
                  {hindDiChadar.tagline}
                </p>
              </div>

              <p className="text-[15px] leading-relaxed text-[#20232C]/78">
                {hindDiChadar.description}
              </p>

              <div className="rule-t rule-b grid grid-cols-3 gap-4 py-4">
                {hindDiChadar.highlights.map((h) => (
                  <div key={h.label}>
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#20232C]/55">
                      {h.label}
                    </p>
                    <p className="mt-1 tnum font-display text-xs font-bold text-[#20232C] sm:text-sm">
                      {h.value}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-[#20232C]/68">
                <strong className="font-semibold text-[#20232C]">Design & UX Impact:</strong>{' '}
                {hindDiChadar.contribution}
              </p>

              <TechTags tech={hindDiChadar.tech} />
              <ProjectLinks project={hindDiChadar} />
            </div>
          </div>
        </motion.article>
      </div>

      {/* Full-Resolution Screenshot Lightbox */}
      <Lightbox
        images={lightbox.project?.images ?? []}
        index={lightbox.index}
        projectTitle={lightbox.project?.title ?? ''}
        onClose={closeLightbox}
        onNavigate={(nextIdx) => setLightbox((prev) => ({ ...prev, index: nextIdx }))}
      />
    </section>
  );
}
