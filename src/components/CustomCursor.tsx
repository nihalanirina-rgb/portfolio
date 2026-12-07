import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

type CursorVariant = 'default' | 'pointer' | 'preview' | 'visit';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.35 });
  const ringY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      if (!visible) setVisible(true);

      const target = event.target as HTMLElement | null;
      if (!target) {
        setVariant('default');
        return;
      }

      const customZone = target.closest<HTMLElement>('[data-cursor]');
      if (customZone) {
        const mode = customZone.dataset.cursor as CursorVariant;
        if (mode === 'preview' || mode === 'visit' || mode === 'pointer') {
          setVariant(mode);
          return;
        }
      }

      const interactive = target.closest('a, button, input, [role="button"]');
      setVariant(interactive ? 'pointer' : 'default');
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    document.addEventListener('pointerenter', handleEnter);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      document.removeEventListener('pointerenter', handleEnter);
    };
  }, [prefersReducedMotion, cursorX, cursorY, visible]);

  if (!enabled || prefersReducedMotion) return null;

  const isLabeled = variant === 'preview' || variant === 'visit';
  const ringSize = isLabeled ? 64 : variant === 'pointer' ? 38 : 26;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full"
      style={{
        x: ringX,
        y: ringY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: ringSize / 26,
      }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className={`w-[26px] h-[26px] rounded-full flex items-center justify-center transition-colors duration-150 ${
          isLabeled
            ? 'bg-[#C4B5FD]/15 border border-[#C4B5FD]/60 backdrop-blur-xs'
            : variant === 'pointer'
              ? 'border border-[#C4B5FD]/70 bg-[#A78BFA]/10'
              : 'border border-white/25'
        }`}
      >
        {isLabeled && (
          <span
            className="text-[4.8px] font-medium tracking-wider text-[#F5F3F7] select-none"
          >
            {variant === 'visit' ? 'Visit' : 'View'}
          </span>
        )}
      </div>
    </motion.div>
  );
}
