import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, index, projectTitle, onClose, onNavigate }) {
  useEffect(() => {
    if (index === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        onNavigate((index + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        onNavigate((index - 1 + images.length) % images.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [index, images, onClose, onNavigate]);

  const current = index !== null && images[index] ? images[index] : null;

  return (
    <AnimatePresence>
      {current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#20232C]/94 p-4 backdrop-blur-sm sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} screenshot viewer`}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col bg-[#F5F1E8] text-[#20232C]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="rule-b flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6">
              <div className="flex items-center gap-3 overflow-hidden">
                <span className="tnum shrink-0 bg-[#20232C] px-2 py-0.5 font-display text-[10px] font-semibold uppercase tracking-widest text-[#F5F1E8]">
                  {index + 1} / {images.length}
                </span>
                <span className="truncate font-display text-sm font-semibold uppercase tracking-wider">
                  {projectTitle} — {current.label}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#20232C]/20 text-[#20232C] transition-colors hover:bg-[#20232C] hover:text-[#F5F1E8]"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#20232C]/8 p-3 sm:p-5">
              <img
                src={current.src}
                alt={current.caption}
                className="max-h-[70vh] w-auto max-w-full object-contain shadow-lg"
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onNavigate((index - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-[#20232C]/85 text-[#F5F1E8] transition-colors hover:bg-[#4565E8] sm:left-5"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate((index + 1) % images.length)}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-[#20232C]/85 text-[#F5F1E8] transition-colors hover:bg-[#4565E8] sm:right-5"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="rule-t flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 text-xs text-[#20232C]/75 sm:px-6 sm:text-sm">
              <p>{current.caption}</p>
              <span className="text-[11px] uppercase tracking-[0.14em] text-[#20232C]/45">
                Esc to close · Arrows to navigate
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
