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
        <h2 className="text-[20px] font-bold text-[#111827] tracking-tight">Settings</h2>
        <p className="text-[13px] text-[#6B7280]">
          Configure how File Organizer scans and organizes your folders.
        </p>
      </div>

      {/* Organize preferences */}
      <section className="bg-white border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" />
          <h3 className="text-[15px] font-semibold text-[#111827]">Organization Preferences</h3>
        </div>

        <label className="flex items-center justify-between gap-4 py-2 border-b border-[#F1F5F9] cursor-pointer">
          <div>
            <p className="text-[14px] font-medium text-[#111827]">Recursive Folder Scanning</p>
            <p className="text-[12px] text-[#6B7280]">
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

        <label className="flex items-center justify-between gap-4 py-2 border-b border-[#F1F5F9] cursor-pointer">
          <div>
            <p className="text-[14px] font-medium text-[#111827]">Keep Original Structure</p>
            <p className="text-[12px] text-[#6B7280]">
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
          <p className="text-[14px] font-medium text-[#111827] mb-2">Default Duplicate Action</p>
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
                      ? 'bg-[#EFF6FF] border-[#2563EB]'
                      : 'bg-white border-[#E5E7EB] hover:bg-[#F8FAFC]'
                  }`}
                >
                  <p className={`text-[13px] font-semibold ${active ? 'text-[#2563EB]' : 'text-[#111827]'}`}>
                    {opt.label}
                  </p>
                  <p className="text-[11px] text-[#6B7280] mt-0.5 leading-snug">{opt.desc}</p>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[#6B7280] mt-2">
            Note: The active FastAPI endpoint currently applies the backend&apos;s configured duplicate policy (default: Keep Both).
          </p>
        </div>
      </section>

      {/* Appearance placeholder */}
      <section className="bg-white border border-[#E5E7EB] rounded-2xl p-5 flex flex-col gap-3">
        <h3 className="text-[15px] font-semibold text-[#111827]">Appearance</h3>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => onUpdateSettings({ theme: 'light' })}
            className="px-4 py-2 rounded-xl border border-[#2563EB] bg-[#EFF6FF] text-[#2563EB] text-[13px] font-semibold"
          >
            Light (Active)
          </button>
          <button
            type="button"
            disabled
            className="px-4 py-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] text-[#94A3B8] text-[13px] font-medium cursor-not-allowed"
          >
            Dark (Coming Soon)
          </button>
        </div>
      </section>

      {/* Backend connection */}
      <section className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl p-4">
        <p className="text-[12px] font-semibold text-[#475569]">Backend API Endpoint</p>
        <p className="text-[13px] font-mono text-[#111827] mt-1">{API_BASE}</p>
      </section>
    </div>
  );
}
