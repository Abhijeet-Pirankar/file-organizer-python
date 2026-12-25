import { Clock, Eye, EyeOff, RotateCcw, Trash2 } from 'lucide-react';
import { HistoryEntry } from '../types';

interface HistoryViewProps {
  entries: HistoryEntry[];
  onClearHistory: () => void;
  onUndo: () => void;
  onToggleWatch: () => void;
  hasFolder: boolean;
  isWatching: boolean;
  isOrganizing: boolean;
}

const ACTION_LABELS: Record<HistoryEntry['action'], string> = {
  organize: 'Organized',
  undo: 'Undone',
  watch_start: 'Watch Started',
  watch_stop: 'Watch Stopped',
  analyze: 'Analyzed',
};

export function HistoryView({
  entries,
  onClearHistory,
  onUndo,
  onToggleWatch,
  hasFolder,
  isWatching,
  isOrganizing,
}: HistoryViewProps) {
  return (
    <div className="h-full flex flex-col gap-4 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold text-[#FAFAFA] tracking-tight">Activity History</h2>
          <p className="text-[13px] text-[#71717A]">
            Recent organization, undo, and watcher sessions stored locally in your browser.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onUndo}
            disabled={isOrganizing}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#18181B] border border-[#27272A] hover:bg-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA] text-[13px] font-medium transition-colors disabled:opacity-50"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Undo Last
          </button>

          <button
            type="button"
            onClick={onToggleWatch}
            disabled={!hasFolder || isOrganizing}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-[13px] font-medium transition-colors disabled:opacity-50 ${
              isWatching
                ? 'bg-[#2563EB]/20 border-[#3B82F6]/60 text-[#3B82F6]'
                : 'bg-[#18181B] border-[#27272A] hover:bg-[#27272A] text-[#A1A1AA] hover:text-[#FAFAFA]'
            }`}
          >
            {isWatching ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {isWatching ? 'Stop Watch' : 'Watch Folder'}
          </button>

          {entries.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#18181B] border border-[#27272A] hover:bg-red-500/15 hover:border-red-500/30 hover:text-[#EF4444] text-[#A1A1AA] text-[13px] font-medium transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 min-h-0 bg-[#111114] border border-[#27272A] rounded-2xl overflow-hidden flex flex-col">
        {entries.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 text-[#71717A]">
            <div className="w-12 h-12 rounded-2xl bg-[#18181B] border border-[#27272A] flex items-center justify-center mb-3">
              <Clock className="w-6 h-6 text-[#71717A]" />
            </div>
            <p className="text-[15px] font-semibold text-[#FAFAFA]">No activity yet</p>
            <p className="text-[13px] mt-1 max-w-sm">
              Analyze or organize a folder from the Home tab to see your session history here.
            </p>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-[#27272A]">
            {entries.map((entry) => {
              const badgeClass =
                entry.status === 'error'
                  ? 'bg-red-500/15 text-[#EF4444] border-red-500/30'
                  : entry.status === 'warning'
                    ? 'bg-amber-500/15 text-[#F59E0B] border-amber-500/30'
                    : 'bg-emerald-500/15 text-[#22C55E] border-emerald-500/30';

              return (
                <div
                  key={entry.id}
                  className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-[#18181B] transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${badgeClass}`}>
                        {ACTION_LABELS[entry.action]}
                      </span>
                      <span className="text-[12px] text-[#71717A]">
                        {new Date(entry.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <p className="mt-1 text-[14px] font-medium text-[#FAFAFA] truncate" title={entry.folder}>
                      {entry.folder || 'Last session'}
                    </p>
                    <p className="text-[12px] text-[#A1A1AA] mt-0.5">{entry.message}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[13px] font-semibold text-[#A1A1AA]">
                      {entry.fileCount} {entry.fileCount === 1 ? 'file' : 'files'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
