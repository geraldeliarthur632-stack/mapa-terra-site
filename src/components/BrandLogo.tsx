interface BrandLogoProps {
  size?: 'header' | 'footer';
}

export function BrandLogo({ size = 'header' }: BrandLogoProps) {
  const heightClass = size === 'header' ? 'h-11 sm:h-12 w-auto' : 'h-14 sm:h-16 w-auto';

  return (
    <span className="inline-flex items-center shrink-0">
      <img
        src="/assets/aistudio/logo_89674d97.webp"
        alt="MAPA TERRA Topografia e Consultoria Ambiental"
        className={`${heightClass} object-contain select-none`}
      />
    </span>
  );
}
