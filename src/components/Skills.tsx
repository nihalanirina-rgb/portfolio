import { useState, type MouseEvent } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cpu,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { RevealText } from './RevealText';

const ICON_MAP: Record<SkillCategory['iconName'], LucideIcon> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  wrench: Wrench,
  brain: Cpu,
};

interface SkillCardProps {
  category: SkillCategory;
  index: number;
  expanded?: boolean;
}

function SkillCard({ category, index, expanded = false }: SkillCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const Icon = ICON_MAP[category.iconName];

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(196, 181, 253, 0.11), rgba(244, 114, 182, 0.04) 45%, transparent 75%)`;

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-200);
    mouseY.set(-200);
  };

  return (
    <motion.article
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.42,
        delay: expanded ? 0 : index * 0.045,
        ease: [0.16, 1, 0.3, 1],
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-2xl border border-white/[0.08] bg-[#12121A] p-6 sm:p-7 overflow-hidden transition-colors duration-200 hover:border-[#C4B5FD]/30 ${
        expanded ? 'md:col-span-2 lg:col-span-3' : ''
      }`}
    >
      {/* Pointer-tracked subtle lavender spotlight */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
      )}

      <div className="relative z-10 flex flex-col h-full">
        {/* Card header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-[#C4B5FD] group-hover:bg-[#A78BFA]/15 group-hover:border-[#C4B5FD]/35 transition-colors duration-200 shrink-0">
              <Icon className="w-[18px] h-[18px]" strokeWidth={1.7} />
            </div>
            <div>
              <span className="block font-mono text-[11px] text-[#6E6C7D] tabular-nums mb-0.5">
                {category.index}
              </span>
              <h3 className="text-[17px] font-semibold text-[#F5F3F7] tracking-tight">
                {category.title}
              </h3>
            </div>
          </div>

          <span className="font-mono text-xs text-[#6E6C7D] tabular-nums shrink-0 pt-1">
            {category.skills.length}
          </span>
        </div>

        {/* Clean hairline-separated skill rows (zero pill clutter, zero fake percentages) */}
        <ul
          className={
            expanded
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 divide-y sm:divide-y-0 border-t border-white/[0.06] pt-4'
              : 'divide-y divide-white/[0.06] border-t border-white/[0.06] mt-auto'
          }
        >
          {category.skills.map((skill) => (
            <li
              key={skill}
              className={`group/item flex items-center justify-between py-3 text-[15px] text-[#D6D3E0] hover:text-[#F5F3F7] transition-colors duration-150 ${
                expanded ? 'sm:border-b sm:border-white/[0.06]' : ''
              }`}
            >
              <span className="transition-transform duration-200 group-hover/item:translate-x-1">
                {skill}
              </span>
              <ArrowRight
                aria-hidden="true"
                className="w-3.5 h-3.5 text-[#C4B5FD] opacity-0 -translate-x-1.5 transition-all duration-200 group-hover/item:opacity-85 group-hover/item:translate-x-0 shrink-0"
              />
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}

export function Skills() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const prefersReducedMotion = useReducedMotion();

  const visibleCategories =
    activeFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeFilter);

  const filterTabs = [
    { id: 'all', label: 'All' },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.shortLabel })),
  ];

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header + interactive filter bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-sm text-[#9E9CAE] mb-5"
            >
              <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">02.</span>
              <span>Technical Skills</span>
            </motion.div>

            <h2 className="font-display text-[clamp(2.05rem,4.1vw,3.2rem)] leading-[1.06] tracking-[-0.03em] font-semibold text-[#F5F3F7]">
              <RevealText inView>
                Technologies &amp;{' '}
                <span className="text-[#C4B5FD]">
                  foundations.
                </span>
              </RevealText>
            </h2>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#12121A] border border-white/[0.07]"
          >
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'text-[#0B0B0F]'
                      : 'text-[#9E9CAE] hover:text-[#F5F3F7]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="skills-filter-active"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[#F5F3F7]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive skill cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => (
              <SkillCard
                key={category.id}
                category={category}
                index={idx}
                expanded={activeFilter !== 'all'}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
