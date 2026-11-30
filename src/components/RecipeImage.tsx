import React, {useEffect, useState} from 'react';
import {useI18n} from '../i18n';
import {RecipeCategory} from '../types';
import {CATEGORY_META} from '../utils/recipeUtils';

interface RecipeImageProps {
  src?: string;
  title: string;
  category: RecipeCategory;
  className?: string;
  compact?: boolean;
}

const FALLBACK_STYLES: Record<
  RecipeCategory,
  {gradient: string; ring: string; badgeBg: string}
> = {
  eld: {
    gradient: 'from-[#8c2f1b] via-[#b4471e] to-[#5c1e12]',
    ring: 'bg-[#ffedd5]/15 border-[#fed7aa]/30',
    badgeBg: 'bg-[#ffedd5]/20 text-[#fff7ed]',
  },
  grill: {
    gradient: 'from-[#7f2b19] via-[#a33b1d] to-[#4f190f]',
    ring: 'bg-[#ffedd5]/15 border-[#fed7aa]/30',
    badgeBg: 'bg-[#ffedd5]/20 text-[#fff7ed]',
  },
  gasol: {
    gradient: 'from-[#224c32] via-[#2d5a3c] to-[#173322]',
    ring: 'bg-[#dcfce7]/15 border-[#bbf7d0]/30',
    badgeBg: 'bg-[#dcfce7]/20 text-[#ecfdf5]',
  },
  ugn: {
    gradient: 'from-[#9a5018] via-[#b8641c] to-[#6e3610]',
    ring: 'bg-[#fef3c7]/15 border-[#fde68a]/30',
    badgeBg: 'bg-[#fef3c7]/20 text-[#fef3c7]',
  },
  vandring: {
    gradient: 'from-[#2a5446] via-[#3d6f5a] to-[#1d3b31]',
    ring: 'bg-[#e6f4ea]/15 border-[#cce8d5]/30',
    badgeBg: 'bg-[#e6f4ea]/20 text-[#f0fdf4]',
  },
  ingenspis: {
    gradient: 'from-[#1f5c47] via-[#2c7a5f] to-[#164032]',
    ring: 'bg-[#d1fae5]/15 border-[#a7f3d0]/30',
    badgeBg: 'bg-[#d1fae5]/20 text-[#ecfdf5]',
  },
  dessert: {
    gradient: 'from-[#92400e] via-[#b45309] to-[#682e0b]',
    ring: 'bg-[#fef3c7]/15 border-[#fde68a]/30',
    badgeBg: 'bg-[#fef3c7]/20 text-[#fffbeb]',
  },
};

export const RecipeImage: React.FC<RecipeImageProps> = ({
  src,
  title,
  category,
  className = '',
  compact = false,
}) => {
  const {t} = useI18n();
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const meta = CATEGORY_META[category];
  const fallback = FALLBACK_STYLES[category];

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={title}
        className={`relative w-full h-full flex flex-col items-center justify-center bg-gradient-to-br ${fallback.gradient} text-[#fdfbf7] p-4 text-center overflow-hidden select-none ${className}`}
      >
        {/* Subtle decorative circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-white/8"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-10 w-40 h-40 rounded-full bg-black/15"
        />

        <div
          className={`relative z-10 flex flex-col items-center justify-center ${
            compact ? 'gap-1.5' : 'gap-2.5'
          } max-w-[90%]`}
        >
          <span
            aria-hidden="true"
            className={`${
              compact ? 'w-11 h-11 text-2xl' : 'w-14 h-14 text-3xl'
            } rounded-2xl border ${fallback.ring} flex items-center justify-center shadow-sm backdrop-blur-xs`}
          >
            {meta.emoji}
          </span>
          <span
            className={`font-display font-bold leading-snug text-[#fdfbf7] drop-shadow-xs line-clamp-2 ${
              compact ? 'text-sm' : 'text-base sm:text-lg'
            }`}
          >
            {title}
          </span>
          <span
            className={`text-[11px] font-medium px-2.5 py-0.5 rounded-md ${fallback.badgeBg}`}
          >
            {t.categories[category]}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#e8dfd0] overflow-hidden">
      {/* Soft warm loading shimmer while photo streams in */}
      {!isLoaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br ${fallback.gradient} opacity-25 animate-pulse`}
        />
      )}
      <img
        src={src}
        alt={title}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
};
