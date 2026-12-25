import { FileText, Image as ImageIcon, MoreHorizontal, Music, Play } from 'lucide-react';
import { CategoryKey, mapBackendCategoryToFilterKey } from '../types';

interface CategoryIconProps {
  category: string;
  size?: 'sm' | 'md';
}

export function CategoryIcon({ category, size = 'md' }: CategoryIconProps) {
  const key: CategoryKey = mapBackendCategoryToFilterKey(category);
  const wrapClass = size === 'sm' ? 'w-6 h-6 rounded-md' : 'w-7 h-7 rounded-lg';
  const iconClass = size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4';

  switch (key) {
    case 'Images':
      return (
        <span className={`${wrapClass} bg-blue-500/15 text-[#3B82F6] inline-flex items-center justify-center shrink-0`}>
          <ImageIcon className={iconClass} strokeWidth={2} />
        </span>
      );
    case 'PDFs':
      return (
        <span className={`${wrapClass} bg-red-500/15 text-[#EF4444] inline-flex items-center justify-center shrink-0`}>
          <FileText className={iconClass} strokeWidth={2} />
        </span>
      );
    case 'Videos':
      return (
        <span className={`${wrapClass} bg-teal-500/15 text-teal-400 inline-flex items-center justify-center shrink-0`}>
          <Play className={`${iconClass} fill-teal-400/20`} strokeWidth={2} />
        </span>
      );
    case 'Documents':
      return (
        <span className={`${wrapClass} bg-[#18181B] text-[#A1A1AA] border border-[#27272A] inline-flex items-center justify-center shrink-0`}>
          <FileText className={iconClass} strokeWidth={2} />
        </span>
      );
    case 'Music':
      return (
        <span className={`${wrapClass} bg-pink-500/15 text-pink-400 inline-flex items-center justify-center shrink-0`}>
          <Music className={iconClass} strokeWidth={2} />
        </span>
      );
    case 'Others':
    default:
      return (
        <span className={`${wrapClass} bg-[#27272A] text-[#D4D4D8] inline-flex items-center justify-center shrink-0`}>
          <MoreHorizontal className={iconClass} strokeWidth={2.2} />
        </span>
      );
  }
}

export function getCategoryBarColor(category: string): string {
  const key: CategoryKey = mapBackendCategoryToFilterKey(category);
  switch (key) {
    case 'Images':
      return 'bg-[#2563EB]';
    case 'PDFs':
      return 'bg-[#EF4444]';
    case 'Videos':
      return 'bg-teal-500';
    case 'Documents':
      return 'bg-[#A1A1AA]';
    case 'Music':
      return 'bg-pink-500';
    case 'Others':
    default:
      return 'bg-[#71717A]';
  }
}
