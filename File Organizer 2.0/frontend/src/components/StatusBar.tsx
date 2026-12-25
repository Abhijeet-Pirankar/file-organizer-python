import { AlertCircle, AlertTriangle, CheckCircle2, Folder, Loader2 } from 'lucide-react';
import { StatusTone } from '../types';

interface StatusBarProps {
  status: string;
  tone: StatusTone;
  fileCount: number;
  isLoading: boolean;
}

export function StatusBar({ status, tone, fileCount, isLoading }: StatusBarProps) {
  const renderIcon = () => {
    if (isLoading) {
      return <Loader2 className="w-4 h-4 text-[#3B82F6] animate-spin shrink-0" />;
    }
    if (tone === 'error') {
      return <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0" />;
    }
    if (tone === 'warning') {
      return <AlertTriangle className="w-4 h-4 text-[#F59E0B] shrink-0" />;
    }
    if (tone === 'info') {
      return <CheckCircle2 className="w-4 h-4 text-[#3B82F6] shrink-0" />;
    }
    return <CheckCircle2 className="w-4 h-4 text-[#22C55E] shrink-0" />;
  };

  return (
    <footer className="h-10 shrink-0 bg-[#0F0F12] border-t border-[#27272A] px-4 flex items-center justify-between text-[13px]">
      <div className="flex items-center gap-2 min-w-0 text-[#A1A1AA]">
        {renderIcon()}
        <span className="truncate font-medium text-[#FAFAFA]">{status}</span>
      </div>

      <div className="flex items-center gap-1.5 text-[#71717A] shrink-0 ml-4">
        <Folder className="w-3.5 h-3.5 text-[#71717A]" />
        <span className="font-medium">
          {fileCount} {fileCount === 1 ? 'file' : 'files'} selected
        </span>
      </div>
    </footer>
  );
}
