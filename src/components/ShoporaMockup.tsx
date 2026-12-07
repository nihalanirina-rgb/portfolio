import { Lock, ExternalLink, Maximize2, ArrowUpRight } from 'lucide-react';
import { ASSETS, PROJECTS_CONTENT } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ShoporaMockupProps {
  onExpand?: () => void;
  isModal?: boolean;
}

export function ShoporaMockup({ onExpand, isModal = false }: ShoporaMockupProps) {
  const { shopora } = PROJECTS_CONTENT;

  return (
    <div className="group/browser relative flex flex-col w-full rounded-2xl border border-white/[0.12] bg-[#0E0E14] overflow-hidden shadow-[0_28px_80px_-24px_rgba(0,0,0,0.85)]">
      {/* Realistic dark browser chrome bar */}
      <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#161620] border-b border-white/[0.08]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.18]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.13]" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/[0.09]" />
        </div>

        <a
          href={shopora.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 min-w-0 max-w-xs flex-1 px-3 py-1 rounded-md bg-[#0C0C12] border border-white/[0.08] text-[11px] font-mono text-[#9E9CAE] hover:text-[#F5F3F7] hover:border-[#C4B5FD]/45 transition-colors"
          title="Open live Shopora website"
        >
          <Lock className="w-2.5 h-2.5 text-[#C4B5FD] shrink-0" />
          <span className="truncate">{shopora.displayUrl}</span>
        </a>

        <div className="flex items-center gap-1.5 shrink-0">
          {!isModal && onExpand && (
            <button
              type="button"
              onClick={onExpand}
              aria-label="Expand Shopora screenshot preview"
              className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#9E9CAE] hover:text-[#F5F3F7] hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          )}
          <a
            href={shopora.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit live Shopora website"
            className="inline-flex items-center justify-center w-7 h-7 rounded-md text-[#9E9CAE] hover:text-[#C4B5FD] hover:bg-white/[0.06] transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Real Shopora live website screenshot */}
      <div className="relative w-full overflow-hidden bg-[#0A0A0D]">
        {isModal ? (
          <ResilientImage
            src={ASSETS.shoporaScreenshot}
            alt="Shopora live full-stack e-commerce storefront showing navigation, hero banner, and featured products"
            fallbackTitle="Shopora Live Website"
            loading="eager"
            className="w-full h-auto block object-cover object-top"
          />
        ) : (
          <button
            type="button"
            onClick={onExpand}
            data-cursor="preview"
            aria-label="Open full-size preview of Shopora screenshot"
            className="relative block w-full text-left cursor-pointer focus-visible:outline-none"
          >
            <ResilientImage
              src={ASSETS.shoporaScreenshot}
              alt="Shopora live full-stack e-commerce storefront showing navigation, hero banner, and featured products"
              fallbackTitle="Shopora Live Website"
              className="w-full h-auto block object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/browser:scale-[1.02]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/35 via-transparent to-transparent opacity-0 group-hover/browser:opacity-100 transition-opacity duration-300"
            />
          </button>
        )}
      </div>

      {/* Clean browser footer bar */}
      <div className="px-4 sm:px-5 py-2.5 bg-[#13131B] border-t border-white/[0.07] flex items-center justify-between gap-3 text-[11px] text-[#9E9CAE]">
        <span>Live application preview</span>
        <a
          href={shopora.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[#C4B5FD] hover:text-[#F5F3F7] transition-colors whitespace-nowrap font-medium"
        >
          <span>Visit live site</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}
