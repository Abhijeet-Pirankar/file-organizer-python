import { Eye, EyeOff, Filter, Loader2, RotateCcw, Settings, Wand2 } from 'lucide-react';
import { CategoryKey, ORGANIZE_CATEGORIES } from '../types';
import { CategoryIcon } from './CategoryIcon';

interface RightPanelProps {
  selectedCategories: Record<CategoryKey, boolean>;
  onToggleCategory: (category: CategoryKey) => void;
  removeDuplicates: boolean;
  onToggleRemoveDuplicates: () => void;
  keepOriginalStructure: boolean;
  onToggleKeepOriginalStructure: () => void;
  hasFolder: boolean;
  isOrganizing: boolean;
  isWatching: boolean;
  onOrganize: () => void;
  onUndo: () => void;
  onToggleWatch: () => void;
}

export function RightPanel({
  selectedCategories,
  onToggleCategory,
  removeDuplicates,
  onToggleRemoveDuplicates,
  keepOriginalStructure,
  onToggleKeepOriginalStructure,
  hasFolder,
  isOrganizing,
  isWatching,
  onOrganize,
  onUndo,
  onToggleWatch,
}: RightPanelProps) {
  return (
    <aside className="w-[300px] shrink-0 bg-[#F8FAFC] border-l border-[#E5E7EB] p-4 flex flex-col gap-4 overflow-y-auto custom-scrollbar">
      {/* Card 1: Organize By */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2 px-1">
          <Filter className="w-4 h-4 text-[#475569]" strokeWidth={2.2} />
          <h3 className="text-[14px] font-semibold text-[#111827]">Organize By</h3>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-xl p-2 flex flex-col gap-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          {ORGANIZE_CATEGORIES.map((category) => {
            const checked = selectedCategories[category];
            return (
              <label
                key={category}
                className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#F8FAFC] cursor-pointer transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <CategoryIcon category={category} size="sm" />
                  <span className="text-[14px] font-medium text-[#111827] truncate">
                    {category}
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleCategory(category)}
                  className="org-checkbox"
                  aria-label={`Include ${category}`}
                />
              </label>
            );
          })}
        </div>
      </section>

      {/* Divider */}
      <hr className="border-[#E5E7EB]" />

      {/* Card 2: Options */}
      <section className="flex flex-col gap-2.5">
        <div className="flex items-center gap-2 px-1">
          <Settings className="w-4 h-4 text-[#475569]" strokeWidth={2.2} />
          <h3 className="text-[14px] font-semibold text-[#111827]">Options</h3>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-xl p-2 flex flex-col gap-0.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <label
            className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#F8FAFC] cursor-pointer transition-colors"
            title="Tracks duplicate-handling preference (backend defaults to safe keep-both renaming)"
          >
            <span className="text-[14px] font-medium text-[#111827]">Remove Duplicates</span>
            <input
              type="checkbox"
              checked={removeDuplicates}
              onChange={onToggleRemoveDuplicates}
              className="org-checkbox"
            />
          </label>

          <label
            className="flex items-center justify-between px-2.5 py-2 rounded-lg hover:bg-[#F8FAFC] cursor-pointer transition-colors"
            title="When enabled, only top-level files are organized so subfolders keep their original structure"
          >
            <span className="text-[14px] font-medium text-[#111827]">Keep Original Structure</span>
            <input
              type="checkbox"
              checked={keepOriginalStructure}
              onChange={onToggleKeepOriginalStructure}
              className="org-checkbox"
            />
          </label>
        </div>
      </section>

      {/* Spacer pushes CTAs cleanly toward bottom */}
      <div className="mt-auto pt-2 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onOrganize}
          disabled={!hasFolder || isOrganizing}
          className="w-full py-3 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] text-white text-[14px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors disabled:bg-[#CBD5E1] disabled:text-white/90 disabled:cursor-not-allowed"
        >
          {isOrganizing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Organizing...
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" strokeWidth={2.2} />
              Organize Files
            </>
          )}
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onUndo}
            disabled={isOrganizing}
            className="py-2 px-2.5 rounded-lg bg-white border border-[#E5E7EB] hover:bg-[#F1F5F9] text-[#475569] text-[12px] font-medium flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Undo Last
          </button>

          <button
            type="button"
            onClick={onToggleWatch}
            disabled={!hasFolder || isOrganizing}
            className={`py-2 px-2.5 rounded-lg border text-[12px] font-medium flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${
              isWatching
                ? 'bg-[#DBEAFE] border-[#93C5FD] text-[#2563EB]'
                : 'bg-white border-[#E5E7EB] hover:bg-[#F1F5F9] text-[#475569]'
            }`}
          >
            {isWatching ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {isWatching ? 'Stop Watch' : 'Watch Folder'}
          </button>
        </div>
      </div>
    </aside>
  );
}
