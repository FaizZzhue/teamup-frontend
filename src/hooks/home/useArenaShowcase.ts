import { useState } from 'react';
import { LANDING_ARENA_SLIDES } from '@/constants/home/landing';

export function useArenaShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const slide = LANDING_ARENA_SLIDES[activeIdx];

  return { activeIdx, setActiveIdx, slide, slides: LANDING_ARENA_SLIDES };
}
