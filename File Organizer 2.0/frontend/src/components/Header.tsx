import { Folder } from 'lucide-react';

export function Header() {
  return (
    <header className="h-14 shrink-0 bg-[#0F0F12] border-b border-[#27272A] px-5 flex items-center justify-between">
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-lg bg-[#2563EB]/15 flex items-center justify-center">
          <Folder className="w-5 h-5 text-[#3B82F6] fill-[#3B82F6]/20" strokeWidth={2} />
        </div>
        <h1 className="text-[18px] font-semibold text-[#FAFAFA] tracking-tight">
          File Organizer
        </h1>
      </div>
      <div className="w-8" aria-hidden="true" />
    </header>
  );
}
