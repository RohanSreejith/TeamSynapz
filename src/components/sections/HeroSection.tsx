import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { SITE_CONFIG } from '../../data/site';
import { EDITORIAL_EASE } from '../ui/Reveal';
import { SynapticField } from '../visuals/SynapticField';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden border-b border-white/[0.08] bg-[#060608] pt-28 pb-10"
    >
      {/* Interactive synaptic backdrop */}
      <SynapticField />

      {/* Subtle architectural vignette & top radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,255,255,0.045),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#060608]"
      />

      {/* Top metadata bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#9a9aa6] uppercase"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#d4c4a8]" />
          <span>{SITE_CONFIG.collectiveLabel}</span>
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
          className="hidden font-mono text-[11px] tracking-[0.2em] text-[#5c5c68] uppercase sm:inline-block"
        >
          03 BUILDERS · COLLECTIVE PORTFOLIO
        </motion.span>
      </div>

      {/* Main focal display */}
      <motion.div
        style={{ y: titleY, opacity: titleOpacity }}
        className="relative z-10 mx-auto my-auto w-full max-w-7xl px-6 py-12 lg:px-10"
      >
        <div className="overflow-visible py-2">
          <motion.h1
            initial={{ y: 28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.12, ease: EDITORIAL_EASE }}
            className="font-script text-[clamp(4rem,13vw,11.5rem)] leading-[1.08] font-normal tracking-normal text-[#f4f4f6] select-none"
          >
            Team{' '}
            <span className="text-[#d4c4a8]">Synapz</span>
          </motion.h1>
        </div>

        <div className="mt-10 grid gap-8 border-t border-white/[0.08] pt-8 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EDITORIAL_EASE }}
            className="lg:col-span-7"
          >
            <p className="font-serif text-2xl leading-[1.2] tracking-[-0.01em] text-[#f4f4f6] italic sm:text-3xl lg:text-4xl">
              “{SITE_CONFIG.tagline}”
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: EDITORIAL_EASE }}
            className="lg:col-span-5"
          >
            <p className="text-sm leading-relaxed text-[#9a9aa6] sm:text-base">
              {SITE_CONFIG.supportingText}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('achievements')}
                className="group inline-flex cursor-pointer items-center gap-2.5 border border-[#f4f4f6]/80 bg-[#f4f4f6] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#060608] uppercase transition-all duration-300 hover:bg-transparent hover:text-[#f4f4f6]"
              >
                <span>View Trophy Room</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollTo('team')}
                className="inline-flex cursor-pointer items-center gap-2 border border-white/15 px-5 py-2.5 font-mono text-[11px] tracking-[0.14em] text-[#f4f4f6] uppercase transition-colors duration-300 hover:border-white/40 hover:bg-white/[0.04]"
              >
                <span>Meet the Team</span>
              </button>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-10"
      >
        <button
          type="button"
          onClick={() => scrollTo('story')}
          className="group inline-flex cursor-pointer items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-[#9a9aa6] uppercase transition-colors hover:text-[#f4f4f6]"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-white/15 transition-colors group-hover:border-white/40">
            <motion.span
              animate={{ y: [0, 3, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </span>
          <span>Scroll to Explore</span>
        </button>

        <span className="font-mono text-[11px] tracking-[0.16em] text-[#5c5c68] uppercase">
          TEAM SYNAPZ / DIGITAL IDENTITY
        </span>
      </motion.div>
    </section>
  );
}
