import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Code2, ExternalLink, Layers } from 'lucide-react';
import { useState } from 'react';
import { COLLECTIVE_PROJECTS } from '../../data/projects';
import type { MediaAsset } from '../../types/portfolio';
import { LightboxModal } from '../ui/LightboxModal';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { EDITORIAL_EASE, Reveal, SectionHeader } from '../ui/Reveal';
import { ArchitecturalFrame } from '../visuals/ArchitecturalFrame';

export function ProjectsSection() {
  const [activeId, setActiveId] = useState(COLLECTIVE_PROJECTS[0]?.id ?? '');
  const [lightboxState, setLightboxState] = useState<{
    assets: MediaAsset[];
    index: number;
    title: string;
    subtitle: string;
  } | null>(null);

  const activeProject =
    COLLECTIVE_PROJECTS.find((p) => p.id === activeId) ?? COLLECTIVE_PROJECTS[0];

  return (
    <section
      id="projects"
      className="relative border-b border-white/[0.08] bg-[#060608] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="03 / SELECTED ENGINEERING"
          title="Systems"
          serifAccent="Engineered."
          description="Major technical builds shipped by Team Synapz—framed by the problem solved, system architecture, and live competition context."
          rightSlot={
            <div className="flex items-center gap-3 border border-white/[0.08] bg-[#0b0b0f] px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-[#9a9aa6] uppercase">
              <Layers className="h-3.5 w-3.5 text-[#9ec5ff]" />
              <span>{COLLECTIVE_PROJECTS.length} Builds Indexed</span>
            </div>
          }
        />

        {/* Interactive Split Stage */}
        <Reveal y={20}>
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left selector list */}
          <div className="flex flex-col border border-white/[0.08] bg-[#09090c] lg:col-span-5">
            {COLLECTIVE_PROJECTS.map((project) => {
              const isActive = project.id === activeProject.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setActiveId(project.id)}
                  className={`group relative flex w-full cursor-pointer items-start justify-between gap-4 border-b border-white/[0.07] p-6 text-left transition-colors duration-300 last:border-b-0 ${
                    isActive
                      ? 'bg-[#111116]'
                      : 'bg-transparent hover:bg-white/[0.025]'
                  }`}
                >
                  {/* Active left bar */}
                  <span
                    className={`absolute top-0 bottom-0 left-0 w-[2px] transition-all duration-300 ${
                      isActive ? 'bg-[#d4c4a8]' : 'bg-transparent'
                    }`}
                  />

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className={`font-mono text-[11px] tracking-[0.16em] ${
                          isActive ? 'text-[#d4c4a8]' : 'text-[#5c5c68]'
                        }`}
                      >
                        {project.index} / {project.year}
                      </span>
                      {project.isPlaceholder && <PlaceholderBadge />}
                    </div>

                    <h3
                      className={`mt-2.5 font-display text-lg font-bold tracking-[-0.02em] transition-colors sm:text-xl ${
                        isActive
                          ? 'text-[#f4f4f6]'
                          : 'text-[#9a9aa6] group-hover:text-[#f4f4f6]'
                      }`}
                    >
                      {project.name}
                    </h3>

                    <p className="mt-1.5 font-mono text-[11px] text-[#5c5c68] line-clamp-1">
                      {project.hackathon}
                    </p>
                  </div>

                  <ArrowUpRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'translate-x-0.5 -translate-y-0.5 text-[#f4f4f6]'
                        : 'text-[#5c5c68] opacity-40 group-hover:opacity-100'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right active showcase panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {activeProject && (
                <motion.div
                  key={activeProject.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  className="border border-white/[0.1] bg-[#0b0b0f] p-6 sm:p-8"
                >
                  {/* Media stage */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    {activeProject.media.map((asset, mediaIdx) => (
                      <div
                        key={asset.id}
                        className={
                          activeProject.media.length === 1 ? 'sm:col-span-2' : ''
                        }
                      >
                        <ArchitecturalFrame
                          asset={asset}
                          aspectClass={
                            activeProject.media.length === 1
                              ? 'aspect-[16/9]'
                              : 'aspect-[16/11]'
                          }
                          monogram={`PRJ ${activeProject.index}`}
                          accentColor="#9ec5ff"
                          onOpenLightbox={() =>
                            setLightboxState({
                              assets: activeProject.media,
                              index: mediaIdx,
                              title: activeProject.name,
                              subtitle: `${activeProject.hackathon} · ${activeProject.year}`,
                            })
                          }
                        />
                      </div>
                    ))}
                  </div>

                  {/* Details */}
                  <div className="mt-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono text-[11px] tracking-[0.16em] text-[#9ec5ff] uppercase">
                        {activeProject.hackathon}
                      </span>
                      {activeProject.isPlaceholder && <PlaceholderBadge />}
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-[#f4f4f6] sm:text-3xl">
                      {activeProject.name}
                    </h3>

                    <div className="mt-5 border-l-2 border-[#d4c4a8]/60 pl-4">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                        Problem Solved
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-[#f4f4f6]/90">
                        {activeProject.problemSolved}
                      </p>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#9a9aa6] sm:text-base">
                      {activeProject.description}
                    </p>

                    {/* Tech stack */}
                    <div className="mt-7 border-t border-white/[0.07] pt-6">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                        Technology Stack
                      </span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {activeProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#f4f4f6]/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/[0.07] pt-6">
                      {activeProject.githubUrl ? (
                        <a
                          href={activeProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-white/20 bg-white/[0.04] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#f4f4f6] uppercase transition-colors hover:border-white/50 hover:bg-white/[0.08]"
                        >
                          <Code2 className="h-3.5 w-3.5" />
                          <span>Source Code</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 border border-white/[0.07] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#5c5c68] uppercase">
                          <Code2 className="h-3.5 w-3.5" />
                          <span>GitHub Link [Pending]</span>
                        </span>
                      )}

                      {activeProject.liveDemoUrl ? (
                        <a
                          href={activeProject.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border border-[#f4f4f6] bg-[#f4f4f6] px-4 py-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[#060608] uppercase transition-colors hover:bg-transparent hover:text-[#f4f4f6]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo</span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-2 border border-white/[0.07] px-4 py-2 font-mono text-[11px] tracking-[0.14em] text-[#5c5c68] uppercase">
                          <ExternalLink className="h-3.5 w-3.5" />
                          <span>Live Demo [Pending]</span>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          </div>
        </Reveal>
      </div>

      <LightboxModal
        assets={lightboxState?.assets ?? []}
        activeIndex={lightboxState ? lightboxState.index : null}
        title={lightboxState?.title}
        subtitle={lightboxState?.subtitle}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(index) =>
          setLightboxState((prev) => (prev ? { ...prev, index } : null))
        }
      />
    </section>
  );
}
