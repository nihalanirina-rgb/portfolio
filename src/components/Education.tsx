import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_CONTENT } from '../data/portfolio';
import { RevealText } from './RevealText';

export function Education() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="relative py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column header */}
          <div className="lg:col-span-4">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-sm text-[#9E9CAE] mb-5"
            >
              <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">05.</span>
              <span>Education</span>
            </motion.div>

            <h2 className="font-display text-[clamp(2rem,3.8vw,3rem)] leading-[1.06] tracking-[-0.03em] font-semibold text-[#F5F3F7]">
              <RevealText inView>
                Academic{' '}
                <span className="text-[#C4B5FD]">
                  foundation.
                </span>
              </RevealText>
            </h2>
          </div>

          {/* Right column minimal timeline card (strictly undergraduate details only) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            <div className="relative pl-7 sm:pl-9">
              {/* Animated vertical hairline timeline stem */}
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? { scaleY: 1 } : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="origin-top absolute left-1.5 top-3 bottom-3 w-[1px] bg-gradient-to-b from-[#C4B5FD] via-white/[0.14] to-transparent"
              />
              {/* Clean geometric timeline node */}
              <span
                aria-hidden="true"
                className="absolute left-0 top-2.5 w-3 h-3 rounded-full border border-[#C4B5FD] bg-[#0B0B0F]"
              />

              <article className="rounded-2xl border border-white/[0.08] bg-[#12121A] p-7 sm:p-9 hover:border-[#C4B5FD]/30 transition-colors duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-white/[0.07]">
                  <span className="font-mono text-sm text-[#C4B5FD] tabular-nums">
                    {EDUCATION_CONTENT.duration}
                  </span>
                  <div className="inline-flex items-center gap-2 text-xs text-[#9E9CAE]">
                    <GraduationCap className="w-4 h-4 text-[#C4B5FD]/80" strokeWidth={1.6} />
                    <span>{EDUCATION_CONTENT.degree}</span>
                  </div>
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F5F3F7] tracking-[-0.02em] mb-2.5">
                  {EDUCATION_CONTENT.institution}
                </h3>

                <p className="text-base text-[#D6D3E0]">
                  {EDUCATION_CONTENT.degree}
                </p>
                <p className="text-base font-medium text-[#C4B5FD] mt-1">
                  {EDUCATION_CONTENT.specialization}
                </p>
              </article>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
