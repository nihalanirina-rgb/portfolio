import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

export function PageIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [show, setShow] = useState(!prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShow(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setShow(false);
    }, 680);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="page-intro"
          aria-hidden="true"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.62, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#08080C]"
        >
          <div className="flex flex-col items-center gap-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-2.5"
            >
              <span className="font-display font-semibold text-3xl sm:text-4xl text-[#F5F3F7] tracking-[-0.03em]">
                Rina Nihalani
              </span>
            </motion.div>

            <div className="w-36 h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                className="h-full origin-left bg-gradient-to-r from-[#C4B5FD] via-[#F472B6] to-[#60A5FA]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
