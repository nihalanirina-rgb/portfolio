const ITEMS = [
  'Full-Stack Development',
  'Data Structures & Algorithms',
  'REST APIs & JWT Authentication',
  'Responsive Interfaces',
  'Problem Solving',
  'ReactJS · NodeJS · MongoDB',
];

export function MarqueeDivider() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-y border-white/[0.06] bg-[#0D0D13]/70 py-4 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0B0B0F] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0B0B0F] to-transparent z-10" />

      <div className="animate-marquee flex items-center gap-10">
        {[0, 1].map((loopIndex) => (
          <div key={loopIndex} className="flex items-center gap-10 shrink-0">
            {ITEMS.map((item) => (
              <div key={`${loopIndex}-${item}`} className="flex items-center gap-10">
                <span className="font-display text-sm font-medium tracking-wide text-[#9E9CAE]/85 whitespace-nowrap">
                  {item}
                </span>
                <span className="text-[#C4B5FD]/40 text-xs" aria-hidden="true">
                  ·
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
