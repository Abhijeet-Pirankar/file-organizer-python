import { AlertCircle, Copy, FileText, HardDrive } from 'lucide-react';
import { Statistics as StatsType, formatBytes } from '../types';

interface StatisticsProps {
  stats: StatsType;
}

export function Statistics({ stats }: StatisticsProps) {
  const cards = [
    {
      label: 'Total Files',
      value: String(stats.totalFiles),
      Icon: FileText,
      iconBg: 'bg-blue-500/15',
      iconColor: 'text-[#3B82F6]',
    },
    {
      label: 'Duplicates',
      value: String(stats.duplicates),
      Icon: Copy,
      iconBg: 'bg-amber-500/15',
      iconColor: 'text-[#F59E0B]',
    },
    {
      label: 'Errors',
      value: String(stats.errors),
      Icon: AlertCircle,
      iconBg: 'bg-red-500/15',
      iconColor: 'text-[#EF4444]',
    },
    {
      label: 'Total Size',
      value: formatBytes(stats.totalSize),
      Icon: HardDrive,
      iconBg: 'bg-emerald-500/15',
      iconColor: 'text-[#22C55E]',
    },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {cards.map(({ label, value, Icon, iconBg, iconColor }) => (
        <div
          key={label}
          className="bg-[#111114] border border-[#27272A] rounded-xl p-3.5 flex items-center gap-3"
        >
          <div className={`w-9 h-9 rounded-lg ${iconBg} ${iconColor} flex items-center justify-center shrink-0`}>
            <Icon className="w-4 h-4" strokeWidth={2.2} />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-[#71717A] truncate">{label}</p>
            <p className="text-[18px] font-bold text-[#FAFAFA] leading-tight truncate">{value}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
