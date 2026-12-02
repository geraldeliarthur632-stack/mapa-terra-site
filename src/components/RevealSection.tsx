import { useRef, type ReactNode } from 'react';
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
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleScrollNext = () => {
    const current = sectionRef.current;
    if (!current) return;
    const nextSection = current.nextElementSibling as HTMLElement | null;
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const footer = document.querySelector('footer');
    footer?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const buttonClasses =
    variant === 'dark'
      ? 'bg-white text-[#114A43] border border-[#DCE3DF] hover:bg-[#EEF2F0] shadow-sm'
      : 'bg-[#114A43] text-white border border-[#0C3530] hover:bg-[#186057] shadow-sm';

  const iconBadgeClasses =
    variant === 'dark'
      ? 'bg-[#114A43] text-white'
      : 'bg-white/15 text-white border border-white/25';

  return (
    <motion.div
      ref={sectionRef}
      initial={{ opacity: 0.9, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}

      {scrollHint && (
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12 pb-8 pt-4 flex items-center justify-center">
          <button
            type="button"
            onClick={handleScrollNext}
            className={`inline-flex items-center gap-3 px-5 py-3 rounded-[4px] text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-150 cursor-pointer ${buttonClasses}`}
          >
            <span
              className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px] ${iconBadgeClasses}`}
            >
              <ChevronDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
            </span>
            <span>{scrollHint}</span>
          </button>
        </div>
      )}
    </motion.div>
  );
}
