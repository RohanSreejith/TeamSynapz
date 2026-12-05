import { Expand, Play } from 'lucide-react';
import type { MediaAsset } from '../../types/portfolio';

interface ArchitecturalFrameProps {
  asset?: MediaAsset;
  aspectClass?: string;
  monogram?: string;
  accentColor?: string;
  variant?: 'portrait' | 'landscape' | 'certificate';
  onOpenLightbox?: () => void;
  className?: string;
}

/**
 * Museum-grade media & placeholder frame.
 * Renders real images/videos cleanly when `asset.src` is provided,
 * and falls back to an architectural studio frame when awaiting media.
 */
export function ArchitecturalFrame({
  asset,
  aspectClass = 'aspect-[16/10]',
  monogram = 'SYZ',
  accentColor = '#d4c4a8',
  variant = 'landscape',
  onOpenLightbox,
  className = '',
}: ArchitecturalFrameProps) {
  const hasRealMedia = Boolean(asset?.src);

  return (
    <div
      className={`group relative overflow-hidden border border-white/[0.08] bg-[#0b0b0f] ${aspectClass} ${
        onOpenLightbox ? 'cursor-pointer' : ''
      } ${className}`}
      onClick={onOpenLightbox}
      role={onOpenLightbox ? 'button' : undefined}
      tabIndex={onOpenLightbox ? 0 : undefined}
      onKeyDown={
        onOpenLightbox
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenLightbox();
              }
            }
          : undefined
      }
      aria-label={onOpenLightbox ? `Inspect ${asset?.caption || 'media'}` : undefined}
    >
      {/* Corner crosshairs */}
      <span className="pointer-events-none absolute top-2 left-2 z-20 h-2.5 w-2.5 border-t border-l border-white/25 transition-colors duration-300 group-hover:border-white/60" />
      <span className="pointer-events-none absolute top-2 right-2 z-20 h-2.5 w-2.5 border-t border-r border-white/25 transition-colors duration-300 group-hover:border-white/60" />
      <span className="pointer-events-none absolute bottom-2 left-2 z-20 h-2.5 w-2.5 border-b border-l border-white/25 transition-colors duration-300 group-hover:border-white/60" />
      <span className="pointer-events-none absolute right-2 bottom-2 z-20 h-2.5 w-2.5 border-r border-b border-white/25 transition-colors duration-300 group-hover:border-white/60" />

      {hasRealMedia && asset?.src ? (
        asset.type === 'video' ? (
          <video
            src={asset.src}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            muted
            loop
            playsInline
            autoPlay
          />
        ) : (
          <img
            src={asset.src}
            alt={asset.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )
      ) : (
        <div className="hairline-grid relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
          {/* Subtle architectural gradient wash */}
          <div
            className="pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-500 group-hover:opacity-55"
            style={{
              background: `radial-gradient(circle at 50% 42%, ${accentColor}1a, transparent 68%)`,
            }}
          />

          {/* Geometric wireframe ornament */}
          <div className="relative z-10 flex flex-col items-center">
            {variant === 'portrait' ? (
              <div className="relative mb-4 flex h-24 w-24 items-center justify-center border border-white/12 bg-[#060608]/80">
                <div
                  className="absolute inset-2 border border-dashed border-white/10"
                />
                <span className="font-display text-2xl font-bold tracking-[0.06em] text-[#f4f4f6]/85">
                  {monogram}
                </span>
              </div>
            ) : variant === 'certificate' ? (
              <div className="relative mb-4 flex h-16 w-24 items-center justify-center border border-white/15 bg-[#060608]/80">
                <div className="flex w-14 flex-col gap-1.5">
                  <div className="h-px w-full bg-white/30" />
                  <div className="h-px w-4/5 bg-white/18" />
                  <div className="h-px w-3/5 bg-white/18" />
                </div>
                <span
                  className="absolute -right-1.5 -bottom-1.5 h-3 w-3 border border-[#060608]"
                  style={{ backgroundColor: accentColor }}
                />
              </div>
            ) : (
              <div className="relative mb-4 flex h-16 w-28 items-center justify-center border border-white/12 bg-[#060608]/80">
                {asset?.type === 'video' ? (
                  <Play className="h-5 w-5 text-[#f4f4f6]/70" />
                ) : (
                  <div className="flex items-center gap-2">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                    <span className="font-mono text-[11px] tracking-[0.2em] text-[#f4f4f6]/70">
                      {monogram}
                    </span>
                  </div>
                )}
              </div>
            )}

            <span className="font-mono text-[10px] tracking-[0.2em] text-[#9a9aa6] uppercase">
              {asset?.kindLabel || 'MEDIA SLOT'}
            </span>
            <p className="mt-1.5 max-w-[240px] text-xs leading-relaxed text-[#5c5c68]">
              {asset?.caption || '[Insert verified media in data config]'}
            </p>
          </div>
        </div>
      )}

      {/* Hover inspect pill */}
      {onOpenLightbox && (
        <div className="pointer-events-none absolute right-3 bottom-3 z-20 flex items-center gap-1.5 border border-white/15 bg-[#060608]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[#f4f4f6] uppercase opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
          <Expand className="h-3 w-3" />
          <span>Inspect</span>
        </div>
      )}
    </div>
  );
}
