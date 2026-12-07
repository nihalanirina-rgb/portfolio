import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Play,
  RotateCcw,
  Pause,
  Layers,
  ShieldCheck,
  Database,
  Globe,
  Copy,
  Check,
} from 'lucide-react';

type StudioTab = 'stack' | 'dsa' | 'profile';

interface ArchNode {
  id: 'client' | 'api' | 'auth' | 'db';
  label: string;
  sublabel: string;
  tools: string;
  summary: string;
  icon: typeof Globe;
}

const ARCH_NODES: ArchNode[] = [
  {
    id: 'client',
    label: 'Client Interface',
    sublabel: 'Responsive UI Layer',
    tools: 'ReactJS · HTML5 · CSS3 · JavaScript',
    summary:
      'Component-based frontend architecture with responsive layouts, interactive forms, and clean state management.',
    icon: Globe,
  },
  {
    id: 'api',
    label: 'Server & REST APIs',
    sublabel: 'Application Layer',
    tools: 'NodeJS · ExpressJS · REST APIs',
    summary:
      'Structured backend routes handling catalog queries, filtering, shopping cart operations, and order workflows.',
    icon: Layers,
  },
  {
    id: 'auth',
    label: 'Security & Access',
    sublabel: 'Auth Middleware',
    tools: 'JWT Authentication · Role-Based Access',
    summary:
      'Token-based request verification separating standard user flows from protected administrator capabilities.',
    icon: ShieldCheck,
  },
  {
    id: 'db',
    label: 'Data Storage',
    sublabel: 'Persistence Layer',
    tools: 'MongoDB · MySQL · SQL',
    summary:
      'Reliable schemas and document collections engineered for consistent reads, indexing, and clean queries.',
    icon: Database,
  },
];

const INITIAL_BARS = [62, 28, 86, 44, 94, 34, 74, 22, 68, 52, 82, 38];

const PROFILE_LINES = [
  { num: '01', code: 'export const developer = {' },
  { num: '02', code: '  name: "Rina Nihalani",' },
  { num: '03', code: '  degree: "B.Tech CSE (Data Science)",' },
  { num: '04', code: '  institute: "GL Bajaj ITM",' },
  { num: '05', code: '  duration: "2024–2028",' },
  { num: '06', code: '  focus: ["Full-Stack Web", "DSA"],' },
  { num: '07', code: '  dsaSolved: "500+",' },
  { num: '08', code: '  award: "Best Innovation · MEDHA#2025",' },
  { num: '09', code: '  status: "Currently learning & building.",' },
  { num: '10', code: '} as const;' },
];

function createShuffledBars(): number[] {
  const arr = [...INITIAL_BARS];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function AboutInteractiveVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<StudioTab>('stack');

  // Architecture tab state
  const [selectedNodeId, setSelectedNodeId] = useState<ArchNode['id']>('client');
  const selectedNode =
    ARCH_NODES.find((node) => node.id === selectedNodeId) ?? ARCH_NODES[0];

  // Sorting visualizer tab state (real bubble/selection sort stepping)
  const [bars, setBars] = useState<number[]>(INITIAL_BARS);
  const [isSorting, setIsSorting] = useState(false);
  const [activeIndices, setActiveIndices] = useState<[number, number] | null>(null);
  const [sortedFrom, setSortedFrom] = useState<number>(INITIAL_BARS.length);
  const sortStepRef = useRef<{ i: number; j: number }>({ i: 0, j: 0 });

  // Profile code tab state
  const [hoveredLine, setHoveredLine] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!isSorting) return;

    const timer = window.setInterval(() => {
      setBars((prev) => {
        const next = [...prev];
        let { i, j } = sortStepRef.current;
        const n = next.length;

        if (i >= n - 1) {
          setIsSorting(false);
          setActiveIndices(null);
          setSortedFrom(0);
          return next;
        }

        setActiveIndices([j, j + 1]);

        if (next[j] > next[j + 1]) {
          [next[j], next[j + 1]] = [next[j + 1], next[j]];
        }

        j += 1;
        if (j >= n - 1 - i) {
          setSortedFrom(n - 1 - i);
          j = 0;
          i += 1;
        }

        sortStepRef.current = { i, j };
        return next;
      });
    }, prefersReducedMotion ? 160 : 120);

    return () => window.clearInterval(timer);
  }, [isSorting, prefersReducedMotion]);

  const handleToggleSort = () => {
    if (sortedFrom === 0) {
      // Restart from a fresh shuffle
      const fresh = createShuffledBars();
      setBars(fresh);
      setSortedFrom(fresh.length);
      setActiveIndices(null);
      sortStepRef.current = { i: 0, j: 0 };
      setIsSorting(true);
      return;
    }
    setIsSorting((prev) => !prev);
  };

  const handleShuffle = () => {
    setIsSorting(false);
    const fresh = createShuffledBars();
    setBars(fresh);
    setSortedFrom(fresh.length);
    setActiveIndices(null);
    sortStepRef.current = { i: 0, j: 0 };
  };

  const handleCopyProfile = async () => {
    const raw = PROFILE_LINES.map((l) => l.code).join('\n');
    try {
      await navigator.clipboard.writeText(raw);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = raw;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1800);
  };

  const tabs: { id: StudioTab; label: string }[] = [
    { id: 'stack', label: 'Architecture' },
    { id: 'dsa', label: 'Visualizer' },
    { id: 'profile', label: 'rina.ts' },
  ];

  return (
    <div className="relative flex flex-col flex-1 min-h-[380px] rounded-2xl border border-white/[0.1] bg-[#111119] overflow-hidden">
      {/* Subtle architectural dot-grid background texture (pure CSS, crisp vector feel) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35 bg-[radial-gradient(rgba(196,181,253,0.16)_1px,transparent_1px)] [background-size:20px_20px]"
      />

      {/* Top interactive tab bar */}
      <div className="relative z-10 flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#161621]/95 border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.18]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.12]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.08]" />
        </div>

        <div
          role="tablist"
          aria-label="Interactive developer preview tabs"
          className="flex items-center gap-1 p-0.5 rounded-lg bg-[#0D0D14] border border-white/[0.07]"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#0B0B0F]' : 'text-[#9E9CAE] hover:text-[#F5F3F7]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="about-studio-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-md bg-[#F5F3F7]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main interactive canvas body */}
      <div className="relative z-10 flex-1 p-5 sm:p-6 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          {activeTab === 'stack' && (
            <motion.div
              key="stack"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between gap-5 flex-1"
            >
              <div className="flex items-center justify-between text-xs text-[#9E9CAE]">
                <span>How I build web applications</span>
                <span className="font-mono text-[11px] text-[#6E6C7D]">
                  Select a layer
                </span>
              </div>

              {/* Interactive 2x2 connected architecture node grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto">
                {ARCH_NODES.map((node, idx) => {
                  const Icon = node.icon;
                  const isSelected = node.id === selectedNodeId;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      onMouseEnter={() => setSelectedNodeId(node.id)}
                      className={`group text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-[#1A1829] border-[#C4B5FD]/55 shadow-[0_0_0_1px_rgba(196,181,253,0.16)]'
                          : 'bg-[#14141E]/90 border-white/[0.07] hover:border-white/[0.18]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2.5">
                        <span
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border transition-colors ${
                            isSelected
                              ? 'bg-[#C4B5FD]/15 border-[#C4B5FD]/40 text-[#DDD6FE]'
                              : 'bg-white/[0.04] border-white/[0.07] text-[#9E9CAE]'
                          }`}
                        >
                          <Icon className="w-4 h-4" strokeWidth={1.7} />
                        </span>
                        <span className="font-mono text-[11px] text-[#6E6C7D] tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-[#F5F3F7] leading-snug">
                        {node.label}
                      </p>
                      <p className="text-xs text-[#9E9CAE] mt-0.5">
                        {node.sublabel}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Dynamic detail readout for the active architecture layer */}
              <div className="border-t border-white/[0.08] pt-4 space-y-1.5 min-h-[82px]">
                <p className="font-mono text-xs text-[#C4B5FD]">
                  {selectedNode.tools}
                </p>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#B8B5C6]">
                  {selectedNode.summary}
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'dsa' && (
            <motion.div
              key="dsa"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between gap-5 flex-1"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#F5F3F7]">
                    Bubble Sort Visualizer
                  </p>
                  <p className="text-xs text-[#9E9CAE]">
                    Interactive algorithm sandbox · 500+ DSA problems solved
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleShuffle}
                    aria-label="Shuffle bars"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-white/[0.12] bg-[#161622] text-[#D6D3E0] hover:text-[#F5F3F7] hover:border-[#C4B5FD]/45 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleSort}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F3F7] text-[#0B0B0F] text-xs font-semibold hover:bg-[#C4B5FD] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {isSorting ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>{sortedFrom === 0 ? 'Run Again' : 'Sort'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Animated sorting bars */}
              <div
                aria-label="Sorting visualization bars"
                className="flex items-end justify-between gap-2 h-44 px-3 pt-4 pb-2 rounded-xl bg-[#0C0C13] border border-white/[0.06]"
              >
                {bars.map((val, idx) => {
                  const isComparing =
                    activeIndices !== null &&
                    (idx === activeIndices[0] || idx === activeIndices[1]);
                  const isSorted = idx >= sortedFrom;

                  return (
                    <div
                      key={idx}
                      className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full"
                    >
                      <motion.div
                        layout
                        transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                        style={{ height: `${val}%` }}
                        className={`w-full rounded-t-md transition-colors duration-150 ${
                          isComparing
                            ? 'bg-gradient-to-t from-[#F472B6] to-[#FBCFE8]'
                            : isSorted
                              ? 'bg-gradient-to-t from-[#7C3AED] to-[#C4B5FD]'
                              : 'bg-white/[0.22]'
                        }`}
                      />
                      <span className="font-mono text-[9px] text-[#6E6C7D] tabular-nums">
                        {val}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Clean unboxed legend */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5 text-xs text-[#9E9CAE]">
                <div className="flex items-center gap-4">
                  <span className="text-[#F9A8D4]">Comparing</span>
                  <span aria-hidden="true" className="text-white/20">·</span>
                  <span className="text-[#C4B5FD]">Sorted</span>
                  <span aria-hidden="true" className="text-white/20">·</span>
                  <span className="text-[#9E9CAE]">Unsorted</span>
                </div>
                <span className="font-mono text-[11px] text-[#6E6C7D]">
                  {sortedFrom === 0 ? 'Sorted' : isSorting ? 'Sorting...' : 'Ready'}
                </span>
              </div>
            </motion.div>
          )}

          {activeTab === 'profile' && (
            <motion.div
              key="profile"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between gap-4 flex-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#9E9CAE]">
                  src/profile/rina.ts
                </span>
                <button
                  type="button"
                  onClick={handleCopyProfile}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-white/[0.1] text-[11px] text-[#D6D3E0] hover:text-[#F5F3F7] hover:border-[#C4B5FD]/45 transition-colors cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="w-3 h-3 text-[#C4B5FD]" />
                      <span className="text-[#C4B5FD]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="rounded-xl bg-[#0C0C13] border border-white/[0.06] py-3 px-2 font-mono text-xs leading-[1.85] overflow-x-auto my-auto">
                {PROFILE_LINES.map((line) => {
                  const isHovered = hoveredLine === line.num;
                  return (
                    <div
                      key={line.num}
                      onMouseEnter={() => setHoveredLine(line.num)}
                      onMouseLeave={() => setHoveredLine(null)}
                      className={`flex items-start gap-4 px-2.5 rounded transition-colors ${
                        isHovered ? 'bg-[#C4B5FD]/[0.09]' : ''
                      }`}
                    >
                      <span className="text-[#565468] select-none tabular-nums shrink-0">
                        {line.num}
                      </span>
                      <span
                        className={`whitespace-pre ${
                          line.num === '01' || line.num === '10'
                            ? 'text-[#C4B5FD]'
                            : 'text-[#E4E1EE]'
                        }`}
                      >
                        {line.code}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[11px] text-[#6E6C7D] border-t border-white/[0.08] pt-3">
                Hover lines to inspect · TypeScript summary
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
