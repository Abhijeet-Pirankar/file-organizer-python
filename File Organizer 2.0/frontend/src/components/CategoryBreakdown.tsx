import { CategoryProgress } from '../types';
import { getCategoryBarColor } from './CategoryIcon';

interface CategoryBreakdownProps {
  categories: CategoryProgress[];
}

export function CategoryBreakdown({ categories }: CategoryBreakdownProps) {
  if (categories.length === 0) return null;

  return (
    <div className="bg-[#111114] border border-[#27272A] rounded-xl p-4">
      <h3 className="text-[13px] font-semibold text-[#FAFAFA] mb-3">Category Breakdown</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
        {categories.map((cat) => (
          <div key={cat.name} className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-medium text-[#A1A1AA]">{cat.name}</span>
              <span className="text-[#71717A]">
                {cat.count} ({cat.percentage.toFixed(0)}%)
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#18181B] overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${getCategoryBarColor(cat.name)}`}
                style={{ width: `${Math.min(Math.max(cat.percentage, 3), 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
