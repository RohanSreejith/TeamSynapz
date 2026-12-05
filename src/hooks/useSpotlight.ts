import type { MouseEvent } from 'react';

/**
 * Updates CSS custom properties (--mouse-x, --mouse-y) for subtle radial spotlight hover.
 */
export function handleSpotlightMove(e: MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  e.currentTarget.style.setProperty('--mouse-x', `${x}px`);
  e.currentTarget.style.setProperty('--mouse-y', `${y}px`);
}
