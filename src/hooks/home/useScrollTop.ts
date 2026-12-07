import { useEffect, useState } from 'react';

export function useScrollTop(threshold = 320) {
  const [terlihat, setTerlihat] = useState(false);

  useEffect(() => {
    function onScroll() {
      setTerlihat(window.scrollY > threshold);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  function scrollKeAtas() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return { terlihat, scrollKeAtas };
}
