import { History, Home, Settings } from 'lucide-react';
import { NavTab } from '../types';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string; Icon: typeof Home }> = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'history', label: 'History', Icon: History },
  { id: 'settings', label: 'Settings', Icon: Settings },
];

export function Sidebar({ activeTab, onSelectTab }: SidebarProps) {
  return (
    <aside className="w-[88px] shrink-0 bg-[#F8FAFC] border-r border-[#E5E7EB] py-4 px-2 flex flex-col items-center gap-2">
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelectTab(id)}
            aria-current={isActive ? 'page' : undefined}
            className={`w-full rounded-xl py-2.5 px-1.5 flex flex-col items-center justify-center gap-1 transition-colors ${
              isActive
                ? 'bg-[#DBEAFE] text-[#2563EB]'
                : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#111827]'
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.9} />
            <span className={`text-[12px] leading-tight ${isActive ? 'font-semibold' : 'font-medium'}`}>
              {label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
