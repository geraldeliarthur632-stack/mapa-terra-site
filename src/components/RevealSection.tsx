import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

interface RevealSectionProps {
  children: ReactNode;
  scrollHint?: string;
  variant?: 'light' | 'dark' | 'sage';
  className?: string;
}

export function RevealSection({
  children,
  scrollHint,
  variant = 'light',
  className = '',
}: RevealSectionProps) {
  const hintColor =
    variant === 'dark'
      ? 'text-[#D8E5E2] border-white/15'
      : 'text-[#4B5753] border-[#DCE3DF]';

  return (
    <motion.div
      initial={{ opacity: 0.9, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}

      {scrollHint && (
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12 pb-7 pt-3 flex items-center justify-center">
          <div
            className={`inline-flex items-center gap-2 border-t pt-3.5 text-xs font-medium tracking-wide ${hintColor}`}
          >
            <ChevronDown className="h-3.5 w-3.5 animate-bounce" aria-hidden="true" />
            <span>{scrollHint}</span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
