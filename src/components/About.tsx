import { motion, useReducedMotion } from 'motion/react';
import { ABOUT_CONTENT } from '../data/portfolio';
import { RevealText } from './RevealText';
import { AboutInteractiveVisual } from './AboutInteractiveVisual';

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Quiet editorial section index */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 text-sm text-[#9E9CAE] mb-6"
        >
          <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">01.</span>
          <span>About</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Editorial prose column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-10">
            <div>
              <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.35rem)] leading-[1.06] tracking-[-0.03em] font-semibold text-[#F5F3F7] mb-10">
                <RevealText inView>
                  {ABOUT_CONTENT.headingPrefix}
                  <span className="text-[#C4B5FD]">
                    {ABOUT_CONTENT.headingAccent}
                  </span>
                </RevealText>
              </h2>

              <div className="space-y-6 max-w-prose">
                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className="text-lg sm:text-[20px] leading-[1.62] font-normal text-[#F5F3F7]"
                >
                  {ABOUT_CONTENT.paragraphs[0]}
                </motion.p>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="text-base leading-[1.78] text-[#9E9CAE]"
                >
                  {ABOUT_CONTENT.paragraphs[1]}
                </motion.p>

                <motion.p
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display text-base sm:text-[18px] leading-[1.65] font-medium text-[#DDD6FE] pt-2"
                >
                  {ABOUT_CONTENT.paragraphs[2]}
                </motion.p>
              </div>
            </div>

            {/* Subtle unboxed editorial metadata strip */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-white/[0.08] pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm"
            >
              <div>
                <p className="text-xs text-[#6E6C7D] mb-1">Focus</p>
                <p className="text-[#F5F3F7] font-medium">
                  Full-Stack Web &amp; Problem Solving
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6E6C7D] mb-1">Specialization</p>
                <p className="text-[#F5F3F7] font-medium">
                  CSE (Data Science) · 2024–2028
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right interactive developer studio visual (replaces static AI desk image) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.72, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-4"
          >
            <AboutInteractiveVisual />

            <div className="flex items-center justify-between gap-4 text-xs text-[#9E9CAE]">
              <span>{ABOUT_CONTENT.caption}</span>
              <span className="font-mono text-[#6E6C7D] tabular-nums shrink-0">
                2024–2028
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
