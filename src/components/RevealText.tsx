import { type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface RevealTextProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'span' | 'p';
  inView?: boolean;
}

export function RevealText({
  children,
  delay = 0,
  className = '',
  as = 'div',
  inView = false,
}: RevealTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const Component = motion[as];

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <Component
        initial={{ y: '105%', opacity: 0 }}
        {...(inView
          ? {
              whileInView: { y: '0%', opacity: 1 },
              viewport: { once: true, amount: 0.25 },
            }
          : {
              animate: { y: '0%', opacity: 1 },
            })}
        transition={{
          duration: 0.68,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="block"
      >
        {children}
      </Component>
    </span>
  );
}
