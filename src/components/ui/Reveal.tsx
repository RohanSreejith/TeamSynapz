import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = 0,
  duration = 0.7,
  y = 24,
  className = '',
}: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  serifAccent,
  description,
  rightSlot,
}: {
  eyebrow: string;
  title: string;
  serifAccent?: string;
  description?: string;
  rightSlot?: ReactNode;
}) {
  return (
    <div className="mb-14 flex flex-col justify-between gap-8 border-b border-white/[0.08] pb-10 lg:mb-20 lg:flex-row lg:items-end">
      <div className="max-w-3xl">
        <Reveal y={14}>
          <p className="mb-4 font-mono text-[11px] tracking-[0.22em] text-[#9a9aa6] uppercase">
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.08} y={20}>
          <h2 className="font-display text-3xl leading-[1.03] font-bold tracking-[-0.03em] text-[#f4f4f6] sm:text-5xl lg:text-6xl">
            {title}{' '}
            {serifAccent && (
              <span className="font-serif font-normal italic text-[#d4c4a8]">
                {serifAccent}
              </span>
            )}
          </h2>
        </Reveal>
        {description && (
          <Reveal delay={0.14} y={16}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#9a9aa6] sm:text-lg">
              {description}
            </p>
          </Reveal>
        )}
      </div>
      {rightSlot && (
        <Reveal delay={0.18} y={14} className="shrink-0">
          {rightSlot}
        </Reveal>
      )}
    </div>
  );
}
