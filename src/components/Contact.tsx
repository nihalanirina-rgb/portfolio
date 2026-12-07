import { useState, type MouseEvent } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Mail, Copy, Check, ArrowUpRight, ArrowUp, X } from 'lucide-react';
import { CONTACT_CONTENT, NAV_ITEMS, type SocialLink } from '../data/portfolio';
import { RevealText } from './RevealText';
import { MagneticButton } from './MagneticButton';

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  switch (id) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M8 10.5V16M8 8V8.2M11.5 16V10.5M11.5 12.6C11.5 11.4 12.4 10.5 13.7 10.5C15 10.5 16 11.4 16 12.8V16"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path
            d="M9.5 18.5C5.5 19.7 5.5 16.5 4 16M14.5 20V16.7C14.5 15.8 14.2 15.1 13.6 14.6C16.2 14.3 19 13.3 19 8.8C19 7.6 18.5 6.5 17.7 5.7C18 4.8 18 3.8 17.6 3C17.6 3 16.6 2.7 14.5 4.1C12.8 3.6 11.1 3.6 9.5 4.1C7.4 2.7 6.4 3 6.4 3C6 3.8 6 4.8 6.3 5.7C5.5 6.5 5 7.6 5 8.8C5 13.3 7.8 14.3 10.4 14.6C9.8 15.1 9.5 15.8 9.5 16.7V20"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" aria-hidden="true">
          <path
            d="M15.4 4.2L8.1 11.5C7.1 12.5 7.1 14.1 8.1 15.1L11.7 18.7C12.7 19.7 14.3 19.7 15.3 18.7L17.9 16.1"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M11.6 13.3H18.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [placeholderNotice, setPlaceholderNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_CONTENT.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback copy method when clipboard API is blocked
      const input = document.createElement('input');
      input.value = CONTACT_CONTENT.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleSocialClick = (
    event: MouseEvent<HTMLAnchorElement>,
    social: SocialLink
  ) => {
    if (social.isPlaceholder) {
      event.preventDefault();
      setPlaceholderNotice(
        `${social.label} URL is currently a placeholder. Update it inside src/data/portfolio.ts when ready.`
      );
    }
  };

  return (
    <footer
      id="contact"
      className="relative pt-24 sm:pt-32 lg:pt-36 pb-12 border-t border-white/[0.06] overflow-hidden"
    >
      {/* Subtle closing ambient gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[54rem] h-[24rem] rounded-full opacity-22 blur-[145px] bg-[radial-gradient(circle,rgba(167,139,250,0.45)_0%,rgba(244,114,182,0.18)_45%,rgba(96,165,250,0.16)_72%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 text-sm text-[#9E9CAE] mb-6"
          >
            <span className="font-mono text-xs text-[#C4B5FD] tabular-nums">06.</span>
            <span>Contact</span>
          </motion.div>

          <h2 className="font-display text-[clamp(2.4rem,5.5vw,4.5rem)] leading-[1.04] tracking-[-0.035em] font-semibold text-[#F5F3F7] mb-6">
            <RevealText inView>
              {CONTACT_CONTENT.headingPrefix}
              <span className="font-bold bg-gradient-to-r from-[#DDD6FE] via-[#F5D0FE] to-[#BFDBFE] bg-clip-text text-transparent">
                {CONTACT_CONTENT.headingAccent}
              </span>
            </RevealText>
          </h2>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base sm:text-lg leading-[1.7] text-[#9E9CAE] max-w-xl mb-10"
          >
            {CONTACT_CONTENT.supportingText}
          </motion.p>

          {/* Interactive email button + one-click copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="flex flex-wrap items-center gap-3.5 mb-14"
          >
            <MagneticButton>
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className="group inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-[#F5F3F7] text-[#0B0B0F] text-sm sm:text-[15px] font-semibold hover:bg-[#C4B5FD] transition-colors duration-200 whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>{CONTACT_CONTENT.email}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 px-4 py-4 rounded-xl border border-white/[0.14] text-sm font-medium text-[#D6D3E0] hover:text-[#F5F3F7] hover:border-[#C4B5FD]/55 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#C4B5FD]" />
                  <span className="text-[#C4B5FD]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        {/* Social profile links row (clearly identified placeholders ready for real URLs) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/[0.08] pt-10"
        >
          {CONTACT_CONTENT.socials.map((social) => (
            <a
              key={social.id}
              href={social.url}
              target={social.isPlaceholder ? undefined : '_blank'}
              rel={social.isPlaceholder ? undefined : 'noopener noreferrer'}
              onClick={(event) => handleSocialClick(event, social)}
              className="group flex items-center justify-between gap-4 px-5 py-4 rounded-xl border border-white/[0.08] bg-[#12121A]/80 hover:border-[#C4B5FD]/40 hover:bg-[#161622] transition-all duration-200"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="text-[#9E9CAE] group-hover:text-[#C4B5FD] transition-colors shrink-0">
                  <SocialIcon id={social.id} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#F5F3F7]">{social.label}</p>
                  <p className="text-xs text-[#6E6C7D] truncate">
                    {social.isPlaceholder ? social.handlePlaceholder : 'View profile'}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#6E6C7D] group-hover:text-[#C4B5FD] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0" />
            </a>
          ))}
        </motion.div>

        {/* Accessible inline notice when clicking placeholder social links */}
        <AnimatePresence>
          {placeholderNotice && (
            <motion.div
              role="status"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2 }}
              className="mt-4 flex items-center justify-between gap-4 px-4 py-3 rounded-xl border border-[#C4B5FD]/25 bg-[#151422] text-xs sm:text-[13px] text-[#DDD6FE]"
            >
              <span>{placeholderNotice}</span>
              <button
                type="button"
                onClick={() => setPlaceholderNotice(null)}
                aria-label="Dismiss notice"
                className="p-1 text-[#9E9CAE] hover:text-[#F5F3F7] cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal quiet footer bar */}
        <div className="mt-16 pt-7 border-t border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-5 text-xs text-[#6E6C7D]">
          <p className="text-[#9E9CAE]">
            © {new Date().getFullYear()} Rina Nihalani
          </p>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="hover:text-[#F5F3F7] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            className="group inline-flex items-center gap-1.5 text-[#9E9CAE] hover:text-[#C4B5FD] transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
