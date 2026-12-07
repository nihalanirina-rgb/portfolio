import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import { Trophy } from 'lucide-react';
import { ACHIEVEMENTS_CONTENT } from '../data/portfolio';
import { RevealText } from './RevealText';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}

function AnimatedCounter({
  target,
  prefix = '',
  suffix = '',
  durationMs = 1500,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.45 });
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(target);
      return;
    }
    if (!isInView) return;

    let frameId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, durationMs, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

function PlatformIcon({ id }: { id: 'leetcode' | 'codechef' | 'gfg' | 'hackerrank' }) {
  switch (id) {
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M15.4 4.2L8.1 11.5C7.1 12.5 7.1 14.1 8.1 15.1L11.7 18.7C12.7 19.7 14.3 19.7 15.3 18.7L17.9 16.1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M11.6 13.3H18.5"
            stroke="#C4B5FD"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M12.2 7.4L15.4 10.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />
        </svg>
      );
    case 'codechef':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M7 11.5C5.6 11.5 4.5 10.4 4.5 9C4.5 7.6 5.6 6.5 7 6.5C7.4 5.1 8.7 4 10.3 4C11.1 4 11.8 4.3 12 4.6C12.2 4.3 12.9 4 13.7 4C15.3 4 16.6 5.1 17 6.5C18.4 6.5 19.5 7.6 19.5 9C19.5 10.4 18.4 11.5 17 11.5V16.5C17 17.6 16.1 18.5 15 18.5H9C7.9 18.5 7 17.6 7 16.5V11.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 15H14.5"
            stroke="#C4B5FD"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'gfg':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <path
            d="M11 12H7.5C5.6 12 4 13.6 4 15.5C4 17.4 5.6 19 7.5 19C9.4 19 11 17.4 11 15.5V12ZM11 12H13M13 12H16.5C18.4 12 20 10.4 20 8.5C20 6.6 18.4 5 16.5 5C14.6 5 13 6.6 13 8.5V12Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'hackerrank':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" fill="none" aria-hidden="true">
          <polygon
            points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 8.5V15.5M14.5 8.5V15.5M9.5 12H14.5"
            stroke="#C4B5FD"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function Achievements() {
  const prefersReducedMotion = useReducedMotion();
  const [awardHovered, setAwardHovered] = useState(false);

  const { dsa, award, gfgRank } = ACHIEVEMENTS_CONTENT;

  return (
    <section
      id="achievements"
      className="relative py-24 sm:py-32 lg:py-36 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section header */}
        <div className="mb-14 sm:mb-16">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 text-sm text-[#9E9CAE] mb-5"
          >
            <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">04.</span>
            <span>Achievements</span>
          </motion.div>

          <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.3rem)] leading-[1.06] tracking-[-0.03em] font-semibold text-[#F5F3F7]">
            <RevealText inView>
              Milestones &amp;{' '}
              <span className="text-[#C4B5FD]">
                recognition.
              </span>
            </RevealText>
          </h2>
        </div>

        {/* Distinctive 3-piece editorial Bento layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Achievement 1: 500+ DSA Problems Solved (Full-width feature card) */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-12 relative rounded-3xl border border-white/[0.09] bg-gradient-to-br from-[#14141F] via-[#12121A] to-[#111119] p-7 sm:p-10 lg:p-12 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-25 blur-[110px] bg-[radial-gradient(circle,rgba(196,181,253,0.45)_0%,rgba(96,165,250,0.18)_60%,transparent_80%)]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-[#C4B5FD] mb-3">
                  01 · Problem Solving
                </p>
                <div className="font-display text-[clamp(4rem,9vw,6.75rem)] leading-[0.95] font-bold tracking-[-0.04em] bg-gradient-to-r from-[#F5F3F7] via-[#DDD6FE] to-[#F5D0FE] bg-clip-text text-transparent">
                  <AnimatedCounter
                    target={dsa.targetNumber}
                    suffix={dsa.suffix}
                    durationMs={1600}
                  />
                </div>
                <p className="text-sm text-[#9E9CAE] mt-3">
                  Data Structures &amp; Algorithms problems solved
                </p>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F3F7] tracking-tight mb-3">
                    {dsa.title}
                  </h3>
                  <p className="text-[15px] sm:text-base leading-[1.75] text-[#9E9CAE] max-w-2xl">
                    {dsa.description}
                  </p>
                </div>

                {/* Four platforms rendered cleanly underneath with fine icons and hairlines (zero pills) */}
                <div className="border-t border-white/[0.08] pt-6 grid grid-cols-2 sm:grid-cols-4 gap-5">
                  {dsa.platforms.map((platform) => (
                    <div
                      key={platform.id}
                      className="group/plat flex items-center gap-2.5 text-sm text-[#D6D3E0] hover:text-[#F5F3F7] transition-colors"
                    >
                      <span className="text-[#9E9CAE] group-hover/plat:text-[#C4B5FD] transition-colors">
                        <PlatformIcon id={platform.id} />
                      </span>
                      <span className="font-medium leading-snug">{platform.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* Achievement 2: Best Innovation Award (Celebratory conic shimmer border card) */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={() => setAwardHovered(true)}
            onMouseLeave={() => setAwardHovered(false)}
            className="lg:col-span-7 relative rounded-3xl p-[1px] overflow-hidden bg-white/[0.09]"
          >
            {/* Subtle rotating celebratory border sweep */}
            <div
              aria-hidden="true"
              className="animate-award-sweep pointer-events-none absolute -inset-[80%] opacity-45 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(196,181,253,0.6)_45deg,rgba(244,114,182,0.55)_90deg,transparent_140deg,transparent_360deg)]"
            />

            <div className="relative z-10 h-full rounded-[23px] bg-gradient-to-br from-[#161423] via-[#12121B] to-[#0F0F16] p-7 sm:p-9 flex flex-col justify-between gap-8 overflow-hidden">
              {/* Subtle celebratory concentric rings expanding gently on hover */}
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : awardHovered
                      ? { scale: 1.12, opacity: 0.28 }
                      : { scale: 1, opacity: 0.12 }
                }
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full border border-[#C4B5FD]/40"
              />
              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : awardHovered
                      ? { scale: 1.18, opacity: 0.2 }
                      : { scale: 1, opacity: 0.08 }
                }
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute -bottom-28 -right-28 w-96 h-96 rounded-full border border-[#F472B6]/40"
              />

              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-xs text-[#C4B5FD]">
                    02 · Hackathon Winner
                  </p>
                  <p className="text-xs sm:text-[13px] text-[#9E9CAE]">
                    {award.event} · {award.mentor}
                  </p>
                </div>

                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : awardHovered
                        ? { y: -3, rotate: -4 }
                        : { y: 0, rotate: 0 }
                  }
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#C4B5FD]/20 to-[#F472B6]/15 border border-[#C4B5FD]/35 flex items-center justify-center text-[#DDD6FE] shrink-0"
                >
                  <Trophy className="w-5 h-5" strokeWidth={1.6} />
                </motion.div>
              </div>

              <div className="relative z-10 space-y-3">
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3F7] tracking-[-0.025em]">
                  {award.title}
                </h3>
                <p className="font-display text-base sm:text-lg font-medium text-[#C4B5FD]">
                  MEDHA#2025 · Mentored by BETIC, IIT Bombay
                </p>
                <p className="text-[15px] leading-[1.72] text-[#9E9CAE] max-w-xl pt-1">
                  {award.description}
                </p>
              </div>
            </div>
          </motion.article>

          {/* Achievement 3: GeeksforGeeks Institute Rank 590 */}
          <motion.article
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative rounded-3xl border border-white/[0.09] bg-[#12121A] p-7 sm:p-9 flex flex-col justify-between gap-8 overflow-hidden hover:border-[#C4B5FD]/30 transition-colors duration-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[#C4B5FD] mb-1.5">
                  03 · Institute Standing
                </p>
                <p className="text-xs sm:text-[13px] text-[#9E9CAE]">
                  GeeksforGeeks
                </p>
              </div>

              <span className="text-[#C4B5FD]/80">
                <PlatformIcon id="gfg" />
              </span>
            </div>

            <div>
              <div className="font-display text-[clamp(3.5rem,7vw,5rem)] leading-none font-bold tracking-[-0.04em] text-[#F5F3F7] mb-4">
                <span className="text-[#C4B5FD] font-semibold mr-0.5">
                  #
                </span>
                <AnimatedCounter target={gfgRank.rank} durationMs={1500} />
              </div>

              <h3 className="text-xl font-semibold text-[#F5F3F7] tracking-tight mb-2">
                {gfgRank.title}
              </h3>
              <p className="text-[15px] leading-[1.68] text-[#9E9CAE]">
                {gfgRank.description}
              </p>
            </div>

            {/* Minimal rising hairline accent animated on viewport reveal */}
            <svg
              aria-hidden="true"
              viewBox="0 0 280 42"
              className="w-full h-9 overflow-visible"
              fill="none"
            >
              <line
                x1="0"
                y1="38"
                x2="280"
                y2="38"
                stroke="rgba(255,255,255,0.07)"
                strokeWidth="1"
              />
              <motion.path
                d="M2 35 C 60 33, 95 28, 145 21 C 195 14, 232 10, 276 4"
                stroke="url(#rankCurve)"
                strokeWidth="1.75"
                strokeLinecap="round"
                initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.35, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
              <defs>
                <linearGradient id="rankCurve" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#A78BFA" />
                  <stop offset="100%" stopColor="#F472B6" />
                </linearGradient>
              </defs>
            </svg>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
