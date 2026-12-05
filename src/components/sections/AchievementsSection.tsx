import { Award, Building2, Calendar, Eye, Trophy } from 'lucide-react';
import { useState } from 'react';
import { COLLECTIVE_ACHIEVEMENTS } from '../../data/achievements';
import { handleSpotlightMove } from '../../hooks/useSpotlight';
import type { CollectiveAchievement, MediaAsset } from '../../types/portfolio';
import { LightboxModal } from '../ui/LightboxModal';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { Reveal, SectionHeader } from '../ui/Reveal';
import { ArchitecturalFrame } from '../visuals/ArchitecturalFrame';

interface LightboxState {
  assets: MediaAsset[];
  index: number;
  title: string;
  subtitle: string;
}

export function AchievementsSection() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const flagship = COLLECTIVE_ACHIEVEMENTS.filter((a) => a.tier === 'flagship');
  const notable = COLLECTIVE_ACHIEVEMENTS.filter((a) => a.tier === 'notable');

  const openMedia = (
    achievement: CollectiveAchievement,
    mediaIndex: number
  ) => {
    setLightbox({
      assets: achievement.media,
      index: mediaIndex,
      title: achievement.eventName,
      subtitle: `${achievement.award} · ${achievement.year}`,
    });
  };

  return (
    <section
      id="achievements"
      className="relative border-b border-white/[0.08] bg-[#08080b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="02 / DIGITAL TROPHY ROOM"
          title="Achievements &"
          serifAccent="Victories."
          description="An editorial archive of Team Synapz hackathon wins, podium finishes, and technical recognitions. Placeholder entries are transparently marked until verified results are added."
          rightSlot={
            <div className="flex items-center gap-3 border border-white/[0.08] bg-[#0c0c10] px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#9a9aa6] uppercase">
              <Trophy className="h-3.5 w-3.5 text-[#d4c4a8]" />
              <span>{COLLECTIVE_ACHIEVEMENTS.length} Curated Entries</span>
            </div>
          }
        />

        {/* Flagship Victories — High Visual Prominence */}
        <div className="space-y-8">
          {flagship.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} y={24}>
              <article
                onMouseMove={handleSpotlightMove}
                className="spotlight-card group relative border border-white/[0.1] bg-[#0b0b0f] p-6 transition-colors duration-300 hover:border-white/20 sm:p-10"
              >
                {/* Top metadata row */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#d4c4a8]">
                      FLAGSHIP // {item.index}
                    </span>
                    {item.isPlaceholder && <PlaceholderBadge />}
                  </div>

                  <div className="flex flex-wrap items-center gap-5 font-mono text-xs text-[#9a9aa6]">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-[#5c5c68]" />
                      {item.organizer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#f4f4f6]">
                      <Calendar className="h-3.5 w-3.5 text-[#d4c4a8]" />
                      {item.year}
                    </span>
                  </div>
                </div>

                {/* Main split content */}
                <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-6">
                    <div className="inline-flex items-center gap-2 border border-[#d4c4a8]/30 bg-[#d4c4a8]/[0.07] px-3 py-1 font-mono text-[11px] tracking-[0.14em] text-[#d4c4a8] uppercase">
                      <Award className="h-3.5 w-3.5" />
                      <span>{item.award}</span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl leading-[1.12] font-bold tracking-[-0.025em] text-[#f4f4f6] sm:text-4xl">
                      {item.eventName}
                    </h3>

                    <p className="mt-5 text-base leading-relaxed text-[#9a9aa6]">
                      {item.description}
                    </p>

                    <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-6">
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                          Prize / Grant
                        </span>
                        <p className="mt-1 font-mono text-sm text-[#f4f4f6]">
                          {item.prizeMoney || '—'}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                          Project Shipped
                        </span>
                        <p className="mt-1 font-mono text-sm text-[#f4f4f6]">
                          {item.projectBuilt || '—'}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Gallery preview frames */}
                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
                    {item.media.map((asset, mediaIdx) => (
                      <div key={asset.id} className="space-y-2">
                        <ArchitecturalFrame
                          asset={asset}
                          aspectClass="aspect-[4/3]"
                          monogram={`WIN ${item.index}`}
                          variant={
                            asset.kindLabel?.includes('CERTIFICATE')
                              ? 'certificate'
                              : 'landscape'
                          }
                          onOpenLightbox={() => openMedia(item, mediaIdx)}
                        />
                        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#5c5c68] uppercase">
                          <span>{asset.kindLabel || 'MEDIA'}</span>
                          <button
                            type="button"
                            onClick={() => openMedia(item, mediaIdx)}
                            className="inline-flex cursor-pointer items-center gap-1 text-[#9a9aa6] transition-colors hover:text-[#f4f4f6]"
                          >
                            <Eye className="h-3 w-3" />
                            <span>View</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Notable Victories — Editorial Archive Grid */}
        {notable.length > 0 && (
          <div className="mt-14">
            <Reveal y={14}>
              <div className="mb-6 flex items-center justify-between">
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6] uppercase">
                  Additional Honors & Competition Ledger
                </p>
              </div>
            </Reveal>

            <div className="grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
              {notable.map((item, idx) => (
                <Reveal key={item.id} delay={idx * 0.06} y={18}>
                  <article
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card flex h-full flex-col justify-between bg-[#09090d] p-7 transition-colors duration-300 hover:bg-[#0e0e14]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] tracking-[0.16em] text-[#5c5c68]">
                          {item.index} // {item.year}
                        </span>
                        {item.isPlaceholder && <PlaceholderBadge />}
                      </div>

                      <p className="mt-5 font-mono text-xs tracking-[0.08em] text-[#d4c4a8]">
                        {item.award}
                      </p>

                      <h3 className="mt-2 font-display text-xl leading-snug font-bold tracking-[-0.02em] text-[#f4f4f6]">
                        {item.eventName}
                      </h3>

                      <p className="mt-2 font-mono text-[11px] text-[#5c5c68]">
                        {item.organizer}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[#9a9aa6]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-8 border-t border-white/[0.06] pt-5">
                      <div className="mb-4 flex items-center justify-between text-xs">
                        <span className="font-mono text-[10px] tracking-[0.14em] text-[#5c5c68] uppercase">
                          Prize
                        </span>
                        <span className="font-mono text-[#f4f4f6]">
                          {item.prizeMoney || '—'}
                        </span>
                      </div>

                      {item.media[0] && (
                        <button
                          type="button"
                          onClick={() => openMedia(item, 0)}
                          className="flex w-full cursor-pointer items-center justify-between border border-white/[0.08] bg-white/[0.02] px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-[#9a9aa6] uppercase transition-colors hover:border-white/25 hover:text-[#f4f4f6]"
                        >
                          <span>Inspect Media / Certificate</span>
                          <Eye className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      <LightboxModal
        assets={lightbox?.assets ?? []}
        activeIndex={lightbox ? lightbox.index : null}
        title={lightbox?.title}
        subtitle={lightbox?.subtitle}
        onClose={() => setLightbox(null)}
        onChangeIndex={(index) =>
          setLightbox((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </section>
  );
}
