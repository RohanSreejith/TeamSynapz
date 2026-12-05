import { SITE_CONFIG } from '../../data/site';
import { handleSpotlightMove } from '../../hooks/useSpotlight';
import { Reveal } from '../ui/Reveal';

export function StorySection() {
  const { story } = SITE_CONFIG;

  return (
    <section
      id="story"
      className="relative border-b border-white/[0.08] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial statement */}
          <div className="lg:col-span-5">
            <Reveal y={14}>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#9a9aa6] uppercase">
                {story.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={0.08} y={22}>
              <h2 className="mt-5 font-display text-3xl leading-[1.06] font-bold tracking-[-0.03em] text-[#f4f4f6] sm:text-5xl">
                Three disciplines,{' '}
                <span className="font-serif font-normal italic text-[#d4c4a8]">
                  one shared architecture.
                </span>
              </h2>
            </Reveal>
          </div>

          {/* Right narrative */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12} y={20}>
              <p className="text-xl leading-relaxed font-normal text-[#f4f4f6]/90 sm:text-2xl">
                {story.lead}
              </p>
            </Reveal>
            <div className="mt-6 space-y-4">
              {story.body.map((paragraph, index) => (
                <Reveal key={index} delay={0.18 + index * 0.06} y={16}>
                  <p className="text-base leading-relaxed text-[#9a9aa6]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Pillar architectural hairline grid */}
        <div className="mt-20 grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-3">
          {story.pillars.map((pillar, idx) => (
            <Reveal key={pillar.index} delay={0.08 * idx} y={18}>
              <div
                onMouseMove={handleSpotlightMove}
                className="spotlight-card h-full bg-[#09090c] p-8 transition-colors duration-300 hover:bg-[#0e0e13]"
              >
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#d4c4a8]">
                  {pillar.index} /
                </span>
                <h3 className="mt-5 font-display text-xl font-bold tracking-[-0.02em] text-[#f4f4f6]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9a9aa6]">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
