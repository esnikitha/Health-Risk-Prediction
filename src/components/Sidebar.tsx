import React from 'react';
import { LayoutDashboard, Stethoscope, TrendingUp, Calculator } from 'lucide-react';

export type NavTab = 'dashboard' | 'assessor' | 'history' | 'calculator';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems: Array<{ id: NavTab; label: string; icon: React.FC<{ className?: string }> }> = [
    { id: 'dashboard', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'assessor', label: 'Health Risk Assessor', icon: Stethoscope },
    { id: 'history', label: 'History & Health Trends', icon: TrendingUp },
    { id: 'calculator', label: 'BMI Calculator', icon: Calculator }
  ];

  return (
    <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-4 flex md:flex-col gap-1.5 overflow-x-auto shrink-0 shadow-sm">
      <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-3 py-2 hidden md:block">
        Navigation Menu
      </div>

      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition whitespace-nowrap md:whitespace-normal cursor-pointer ${
              isActive
                ? 'bg-cyan-50 text-cyan-700 border border-cyan-200 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-cyan-600' : 'text-slate-400'}`} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
};
