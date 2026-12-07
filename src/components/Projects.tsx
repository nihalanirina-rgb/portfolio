import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'motion/react';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS_CONTENT } from '../data/portfolio';
import { RevealText } from './RevealText';
import { MagneticButton } from './MagneticButton';
import { ShoporaMockup } from './ShoporaMockup';
import { TaskManagerMockup } from './TaskManagerMockup';

type ActiveModal = 'shopora' | 'taskManager' | null;

export function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  // Subtle 3D tilt for the primary featured Shopora browser frame
  const tiltRef = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 });

  const handleTiltMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-normY * 4.5);
    rawRotateY.set(normX * 4.5);
  };

  const handleTiltLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveModal(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal]);

  const { shopora, taskManager } = PROJECTS_CONTENT;

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 lg:py-36 border-t border-white/[0.06]"
    >
      {/* Subtle atmospheric radial glow behind featured project */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/2 -translate-x-1/2 w-[56rem] h-[28rem] rounded-full opacity-20 blur-[150px] bg-[radial-gradient(circle,rgba(167,139,250,0.42)_0%,rgba(244,114,182,0.14)_50%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-sm text-[#9E9CAE] mb-5"
            >
              <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">03.</span>
              <span>Featured Projects</span>
            </motion.div>

            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.06] tracking-[-0.03em] font-semibold text-[#F5F3F7]">
              <RevealText inView>
                Selected{' '}
                <span className="text-[#C4B5FD]">
                  builds.
                </span>
              </RevealText>
            </h2>
          </div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-sm sm:text-[15px] text-[#9E9CAE] max-w-sm leading-relaxed"
          >
            Interactive previews of my real-world web development work. Explore the interfaces directly or open Shopora live.
          </motion.p>
        </div>

        {/* PROJECT 1: SHOPORA — Primary Featured Full-Stack Showcase */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-white/[0.1] bg-gradient-to-b from-[#14141E] to-[#101017] p-6 sm:p-8 lg:p-11 mb-12 lg:mb-16"
        >
          {/* Editorial top strip: project number, role & clean unboxed stack */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/[0.07]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-[#9E9CAE]">
              <span className="font-mono text-[#C4B5FD] tabular-nums">01</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F5F3F7] font-medium">Primary Featured Project</span>
              <span aria-hidden="true">·</span>
              <span>{shopora.subtitle}</span>
            </div>

            {/* Clean unboxed technology stack metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#C4B5FD]/90">
              {shopora.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < shopora.stack.length - 1 && (
                    <span aria-hidden="true" className="text-white/20">
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* Project editorial details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-7">
              <div>
                <h3 className="font-display text-3xl sm:text-4xl lg:text-[44px] leading-none font-bold tracking-[-0.03em] text-[#F5F3F7] mb-2.5">
                  {shopora.name}
                </h3>
                <p className="font-display text-base sm:text-lg font-medium text-[#C4B5FD] mb-6">
                  {shopora.subtitle}
                </p>

                <div className="space-y-4 text-[15px] leading-[1.72] text-[#9E9CAE]">
                  <p className="text-[#D6D3E0]">{shopora.descriptions[0]}</p>
                  <p>{shopora.descriptions[1]}</p>
                </div>
              </div>

              {/* Clean hairline capability list */}
              <ul className="border-t border-white/[0.07] pt-5 space-y-2.5 text-sm text-[#D6D3E0]">
                {shopora.capabilities.map((cap, idx) => (
                  <li key={cap} className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-[#6E6C7D] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              {/* Functional CTAs — live link only (no invented GitHub URL) */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton>
                  <a
                    href={shopora.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="visit"
                    className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F5F3F7] text-[#0B0B0F] text-sm font-semibold hover:bg-[#C4B5FD] transition-colors duration-200 whitespace-nowrap shrink-0"
                  >
                    <span>View Live Project</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => setActiveModal('shopora')}
                  className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-white/[0.12] text-sm font-medium text-[#D6D3E0] hover:text-[#F5F3F7] hover:border-[#C4B5FD]/45 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand Preview</span>
                </button>
              </div>
            </div>

            {/* Interactive 3D tilt realistic Shopora browser mockup */}
            <div
              ref={tiltRef}
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
              className="lg:col-span-7 [perspective:1200px]"
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { rotateX, rotateY, transformStyle: 'preserve-3d' }
                }
                className="w-full"
              >
                <ShoporaMockup onExpand={() => setActiveModal('shopora')} />
              </motion.div>
            </div>
          </div>
        </motion.article>

        {/* PROJECT 2: Responsive Task Manager — Asymmetric complementary layout */}
        <motion.article
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-white/[0.08] bg-[#12121A] p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-7 mb-8 border-b border-white/[0.07]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-[13px] text-[#9E9CAE]">
              <span className="font-mono text-[#C4B5FD] tabular-nums">02</span>
              <span aria-hidden="true">·</span>
              <span>{taskManager.subtitle}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#C4B5FD]/90">
              {taskManager.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < taskManager.stack.length - 1 && (
                    <span aria-hidden="true" className="text-white/20">
                      |
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Interactive Task Manager preview (left on desktop to vary visual rhythm) */}
            <div className="lg:col-span-7 order-2 lg:order-1">
              <TaskManagerMockup onExpand={() => setActiveModal('taskManager')} />
            </div>

            {/* Editorial copy */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-between space-y-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.1] font-semibold tracking-[-0.025em] text-[#F5F3F7] mb-4">
                  {taskManager.name}
                </h3>
                <p className="text-[15px] leading-[1.75] text-[#9E9CAE]">
                  {taskManager.description}
                </p>
              </div>

              <ul className="border-t border-white/[0.07] pt-5 space-y-2.5 text-sm text-[#D6D3E0]">
                {taskManager.capabilities.map((cap, idx) => (
                  <li key={cap} className="flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-[#6E6C7D] tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setActiveModal('taskManager')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/[0.14] text-sm font-medium text-[#F5F3F7] hover:border-[#C4B5FD]/55 hover:text-[#C4B5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand Interactive Preview</span>
                </button>
              </div>
            </div>
          </div>
        </motion.article>
      </div>

      {/* Fullscreen interactive preview lightbox modal */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              activeModal === 'shopora'
                ? 'Shopora interactive preview'
                : 'Responsive Task Manager interactive preview'
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveModal(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#06060A]/88 backdrop-blur-md p-4 sm:p-8 overflow-y-auto"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl space-y-4 my-auto"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-[#F5F3F7]">
                    {activeModal === 'shopora' ? shopora.name : taskManager.name}
                  </p>
                  <p className="text-xs text-[#9E9CAE]">
                    {activeModal === 'shopora'
                      ? shopora.stack.join(' | ')
                      : taskManager.stack.join(' | ')}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {activeModal === 'shopora' && (
                    <a
                      href={shopora.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#F5F3F7] text-[#0B0B0F] text-xs font-semibold hover:bg-[#C4B5FD] transition-colors whitespace-nowrap"
                    >
                      <span>View Live</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveModal(null)}
                    aria-label="Close preview modal"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/[0.14] text-[#F5F3F7] hover:bg-white/[0.08] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {activeModal === 'shopora' ? (
                <ShoporaMockup isModal />
              ) : (
                <TaskManagerMockup isModal />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
