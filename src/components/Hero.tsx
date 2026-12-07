import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { ASSETS, HERO_CONTENT } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { RevealText } from './RevealText';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between pt-24 pb-10 sm:pt-28 sm:pb-12 overflow-hidden bg-[#0B0B0F]"
    >
      {/* Full-bleed editorial portrait layered seamlessly behind Rina's name */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={
          prefersReducedMotion
            ? undefined
            : { y: portraitY, scale: portraitScale }
        }
        className="pointer-events-none absolute inset-0 lg:left-[10%] overflow-hidden"
      >
        <ResilientImage
          src={ASSETS.rinaPortrait}
          alt="Portrait of Rina Nihalani"
          fallbackTitle="Rina Nihalani"
          loading="eager"
          className="w-full h-full object-cover object-[56%_16%] sm:object-[54%_18%] lg:object-[64%_16%] brightness-[0.76] contrast-[1.06] saturate-[0.9]"
        />

        {/* Soft subtle cool-violet atmospheric veil harmonizing studio daylight with dark canvas */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-[#0B0B0F]/85 via-[#1B1530]/28 to-[#60A5FA]/10 mix-blend-multiply"
        />

        {/* Measured horizontal scrim ensuring crisp contrast behind headline on the left while keeping Rina's portrait clear */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B0B0F] via-[#0B0B0F]/72 lg:via-[#0B0B0F]/56 to-[#0B0B0F]/18"
        />

        {/* Extra soft mobile scrim so foreground text stays effortless to read */}
        <div
          aria-hidden="true"
          className="absolute inset-0 lg:hidden bg-gradient-to-b from-[#0B0B0F]/40 via-[#0B0B0F]/58 to-[#0B0B0F]"
        />

        {/* Top, bottom, and right edge fades seamlessly melting the photograph into #0B0B0F */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F] via-transparent to-[#0B0B0F]/65"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 right-0 w-36 bg-gradient-to-l from-[#0B0B0F] to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#0B0B0F] to-transparent"
        />
      </motion.div>

      {/* Subtle animated ambient lavender/pink/blue glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="ambient-drift-a absolute -top-28 right-[8%] w-[30rem] h-[30rem] rounded-full opacity-20 blur-[130px] bg-[radial-gradient(circle,rgba(167,139,250,0.45)_0%,rgba(244,114,182,0.18)_52%,transparent_74%)]" />
        <div className="ambient-drift-b absolute bottom-[-10%] left-[-6%] w-[32rem] h-[32rem] rounded-full opacity-22 blur-[140px] bg-[radial-gradient(circle,rgba(96,165,250,0.34)_0%,rgba(124,58,237,0.22)_48%,transparent_72%)]" />
      </div>

      {/* Subtle floating geometric frame accents */}
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden lg:block absolute top-28 right-12 w-4 h-4 border-t border-r border-[#C4B5FD]/45 z-10"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReducedMotion ? undefined : { y: [6, -6, 6] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none hidden lg:block absolute bottom-32 right-12 w-4 h-4 border-b border-r border-white/25 z-10"
      />

      {/* Foreground typographic hero positioned cleanly across Rina's portrait */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 flex-1 flex items-end lg:items-center pt-44 sm:pt-52 lg:pt-8 pb-6">
        <div className="w-full max-w-3xl">
          {/* Quiet unboxed status indicator */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 text-sm text-[#DDD6FE] mb-6"
          >
            <span
              aria-hidden="true"
              className="h-[1px] w-7 bg-gradient-to-r from-[#C4B5FD] to-[#F472B6]/70"
            />
            <span className="font-medium tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
              {HERO_CONTENT.status}
            </span>
          </motion.div>

          {/* Primary Heading in crisp upright Bricolage Grotesque */}
          <h1 className="font-display text-[clamp(2.75rem,6.4vw,5.4rem)] leading-[1.01] tracking-[-0.035em] font-semibold text-[#F5F3F7] mb-6 drop-shadow-[0_8px_32px_rgba(11,11,15,0.65)]">
            <RevealText delay={0.62} as="span">
              {HERO_CONTENT.greeting}
            </RevealText>
            <RevealText delay={0.72} as="span">
              <span className="font-bold bg-gradient-to-r from-[#FFFFFF] via-[#EDE9FE] to-[#DDD6FE] bg-clip-text text-transparent">
                {HERO_CONTENT.name}
              </span>
            </RevealText>
          </h1>

          {/* Subtitle with clean unboxed separators */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.84, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base font-medium text-[#E8E5F0] mb-5 drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]"
          >
            {HERO_CONTENT.subtitle.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                <span>{role}</span>
                {index < HERO_CONTENT.subtitle.length - 1 && (
                  <span aria-hidden="true" className="text-[#C4B5FD]/75">
                    |
                  </span>
                )}
              </span>
            ))}
          </motion.p>

          {/* Human introduction */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.92, ease: [0.16, 1, 0.3, 1] }}
            className="text-base sm:text-[17px] leading-[1.7] text-[#C8C5D4] max-w-xl mb-9 drop-shadow-[0_2px_16px_rgba(0,0,0,0.8)]"
          >
            {HERO_CONTENT.introduction}
          </motion.p>

          {/* CTA pair */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 sm:gap-5"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F5F3F7] text-[#0B0B0F] text-sm font-semibold hover:bg-[#C4B5FD] transition-colors duration-200 whitespace-nowrap shrink-0 shadow-[0_12px_32px_-8px_rgba(0,0,0,0.65)]"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.14}>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-white/[0.22] bg-[#0B0B0F]/45 backdrop-blur-md text-sm font-medium text-[#F5F3F7] hover:border-[#C4B5FD]/70 hover:text-[#C4B5FD] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Full-width verified highlight strip + elegant scroll indicator */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 pt-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 1.08, ease: [0.16, 1, 0.3, 1] }}
          className="border-t border-white/[0.12] pt-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 flex-1">
            {HERO_CONTENT.highlights.map((item) => (
              <div key={item.value} className="flex flex-col gap-0.5">
                <span className="font-mono text-lg sm:text-xl font-medium text-[#F5F3F7] tabular-nums tracking-tight">
                  {item.value}
                </span>
                <span className="text-xs sm:text-[13px] text-[#B5B2C4]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex items-center gap-2.5 text-xs font-medium text-[#C8C5D4] hover:text-[#C4B5FD] transition-colors self-start md:self-center shrink-0 whitespace-nowrap"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-white/[0.18] bg-[#0B0B0F]/40 backdrop-blur-sm group-hover:border-[#C4B5FD]/60 transition-colors"
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
