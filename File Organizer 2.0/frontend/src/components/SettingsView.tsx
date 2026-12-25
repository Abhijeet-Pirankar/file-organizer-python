import { SlidersHorizontal } from 'lucide-react';
import { AppSettings, DuplicateActionPref } from '../types';
import { API_BASE } from '../services/organizerApi';

interface SettingsViewProps {
  settings: AppSettings;
  onUpdateSettings: (patch: Partial<AppSettings>) => void;
  keepOriginalStructure: boolean;
  onToggleKeepOriginalStructure: () => void;
}

const DUPLICATE_OPTIONS: Array<{ value: DuplicateActionPref; label: string; desc: string }> = [
  { value: 'keep_both', label: 'Keep Both', desc: 'Automatically rename conflicting files (e.g. file_1.ext).' },
  { value: 'skip', label: 'Skip', desc: 'Leave conflicting files untouched in their original folder.' },
  { value: 'replace', label: 'Replace', desc: 'Overwrite existing destination files with newer ones.' },
  { value: 'ask', label: 'Ask Every Time', desc: 'Prompt before resolving each conflict (when supported).' },
];

export function SettingsView({
  settings,
  onUpdateSettings,
  keepOriginalStructure,
  onToggleKeepOriginalStructure,
}: SettingsViewProps) {
  return (
    <div className="h-full flex flex-col gap-5 overflow-y-auto custom-scrollbar pr-1 animate-fade-in">
      <div>
        <h2 className="text-[20px] font-bold text-[#FAFAFA] tracking-tight">Settings</h2>
        <p className="text-[13px] text-[#71717A]">
          Configure how File Organizer scans and organizes your folders.
        </p>
      </div>

      {/* Organize preferences */}
      <section className="bg-[#111114] border border-[#27272A] rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#3B82F6]" />
          <h3 className="text-[15px] font-semibold text-[#FAFAFA]">Organization Preferences</h3>
        </div>

        <label className="flex items-center justify-between gap-4 py-2 border-b border-[#27272A] cursor-pointer">
          <div>
            <p className="text-[14px] font-medium text-[#FAFAFA]">Recursive Folder Scanning</p>
            <p className="text-[12px] text-[#A1A1AA]">
              Include files inside nested subfolders when analyzing and organizing.
            </p>
          </div>
          <input
            type="checkbox"
            checked={settings.recursive}
            onChange={(event) => onUpdateSettings({ recursive: event.target.checked })}
            className="org-checkbox"
          />
        </label>

        <label className="flex items-center justify-between gap-4 py-2 border-b border-[#27272A] cursor-pointer">
          <div>
            <p className="text-[14px] font-medium text-[#FAFAFA]">Keep Original Structure</p>
            <p className="text-[12px] text-[#A1A1AA]">
              When enabled, subfolders remain intact and only top-level files are sorted.
            </p>
          </div>
          <input
            type="checkbox"
            checked={keepOriginalStructure}
            onChange={onToggleKeepOriginalStructure}
            className="org-checkbox"
          />
        </label>

        <div className="pt-1">
          <p className="text-[14px] font-medium text-[#FAFAFA] mb-2">Default Duplicate Action</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DUPLICATE_OPTIONS.map((opt) => {
              const active = settings.duplicateAction === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onUpdateSettings({ duplicateAction: opt.value })}
                  className={`text-left p-3 rounded-xl border transition-colors ${
                    active
                      ? 'bg-[#2563EB]/15 border-[#2563EB]'
                      : 'bg-[#18181B] border-[#27272A] hover:bg-[#27272A]/60'
                  }`}
                >
                  <p className={`text-[13px] font-semibold ${active ? 'text-[#3B82F6]' : 'text-[#FAFAFA]'}`}>
                    {opt.label}
                  </p>
                  <p className="text-[11px] text-[#A1A1AA] mt-0.5 leading-snug">{opt.desc}</p>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[#71717A] mt-2">
            Note: The active FastAPI endpoint currently applies the backend&apos;s configured duplicate policy (default: Keep Both).
          </p>
        </div>
      </section>

      {/* Appearance placeholder */}
      <section className="bg-[#111114] border border-[#27272A] rounded-2xl p-5 flex flex-col gap-3">
        <h3 className="text-[15px] font-semibold text-[#FAFAFA]">Appearance</h3>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onUpdateSettings({ theme: 'dark' })}
            className="px-4 py-2 rounded-xl border border-[#2563EB] bg-[#2563EB]/15 text-[#3B82F6] text-[13px] font-semibold"
          >
            Dark (Active)
          </button>
          <button
            type="button"
            disabled
            className="px-4 py-2 rounded-xl border border-[#27272A] bg-[#18181B] text-[#71717A] text-[13px] font-medium cursor-not-allowed"
          >
            Light (Coming Soon)
          </button>
        </div>
      </section>

      {/* Backend connection */}
      <section className="bg-[#111114] border border-[#27272A] rounded-2xl p-4">
        <p className="text-[12px] font-semibold text-[#A1A1AA]">Backend API Endpoint</p>
        <p className="text-[13px] font-mono text-[#FAFAFA] mt-1">{API_BASE}</p>
      </section>
    </div>
  );
}
