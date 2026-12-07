import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrollTop } from '@/hooks/home/useScrollTop';

export function ScrollToTopButton() {
  const { terlihat, scrollKeAtas } = useScrollTop();

  return (
    <AnimatePresence>
      {terlihat && (
        <motion.button
          type="button"
          onClick={scrollKeAtas}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          aria-label="Kembali ke atas"
          title="Kembali ke atas"
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-black/40 ring-2 ring-black/20 transition-transform hover:-translate-y-0.5 hover:brightness-95 active:scale-95 cursor-pointer"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
