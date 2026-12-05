import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import type { MediaAsset } from '../../types/portfolio';
import { ArchitecturalFrame } from '../visuals/ArchitecturalFrame';

interface LightboxModalProps {
  assets: MediaAsset[];
  activeIndex: number | null;
  title?: string;
  subtitle?: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function LightboxModal({
  assets,
  activeIndex,
  title,
  subtitle,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && assets[activeIndex] !== undefined;
  const currentAsset = isOpen ? assets[activeIndex] : undefined;

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && assets.length > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex - 1 + assets.length) % assets.length);
      }
      if (e.key === 'ArrowRight' && assets.length > 1 && activeIndex !== null) {
        onChangeIndex((activeIndex + 1) % assets.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, assets.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && currentAsset && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060608]/92 p-4 backdrop-blur-xl sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title || 'Media inspection modal'}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl border border-white/12 bg-[#0b0b0f] p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="mb-4 flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                {subtitle && (
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#9a9aa6] uppercase">
                    {subtitle}
                  </p>
                )}
                {title && (
                  <h3 className="mt-1 font-display text-lg font-bold text-[#f4f4f6] sm:text-xl">
                    {title}
                  </h3>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center border border-white/12 text-[#9a9aa6] transition-colors hover:border-white/30 hover:text-[#f4f4f6]"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Media stage */}
            {currentAsset.src ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/[0.08] bg-[#060608]">
                {currentAsset.type === 'video' ? (
                  <video
                    src={currentAsset.src}
                    controls
                    autoPlay
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <img
                    src={currentAsset.src}
                    alt={currentAsset.alt}
                    className="h-full w-full object-contain"
                  />
                )}
              </div>
            ) : (
              <ArchitecturalFrame
                asset={currentAsset}
                aspectClass="aspect-[16/10]"
                variant={
                  currentAsset.kindLabel?.includes('CERTIFICATE')
                    ? 'certificate'
                    : 'landscape'
                }
              />
            )}

            {/* Footer controls */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#d4c4a8] uppercase">
                  {currentAsset.kindLabel || 'ARTIFACT'}
                </span>
                <p className="mt-1 text-sm text-[#9a9aa6]">{currentAsset.caption}</p>
              </div>

              {assets.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onChangeIndex((activeIndex - 1 + assets.length) % assets.length)
                    }
                    className="flex h-9 w-9 items-center justify-center border border-white/12 text-[#f4f4f6] transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                    aria-label="Previous media"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="px-2 font-mono text-xs text-[#9a9aa6]">
                    {activeIndex + 1} / {assets.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % assets.length)}
                    className="flex h-9 w-9 items-center justify-center border border-white/12 text-[#f4f4f6] transition-colors hover:border-white/30 hover:bg-white/[0.04]"
                    aria-label="Next media"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
