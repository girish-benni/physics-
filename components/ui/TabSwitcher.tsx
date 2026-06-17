import React from 'react';

interface Tab<T extends string> {
  id: T;
  label: string;
}

interface TabSwitcherProps<T extends string> {
  tabs: Tab<T>[];
  activeTab: T;
  onTabChange: (tab: T) => void;
  variant?: 'primary' | 'secondary';
}

export function TabSwitcher<T extends string>({
  tabs,
  activeTab,
  onTabChange,
  variant = 'primary',
}: TabSwitcherProps<T>) {
  const activeClass =
    variant === 'primary'
      ? 'bg-brand-accent/90 text-slate-900 shadow-md'
      : 'bg-brand-accent/20 text-brand-accent shadow';

  const inactiveClass =
    variant === 'primary'
      ? 'bg-transparent text-brand-muted hover:bg-brand-glass hover:text-slate-100'
      : 'text-brand-muted hover:bg-brand-glass hover:text-slate-100';

  return (
    <div className={`flex ${variant === 'primary' ? 'space-x-2' : 'justify-center space-x-1'} ${variant === 'secondary' ? 'p-1 bg-slate-700/50 rounded-lg' : ''}`}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`w-full py-${variant === 'primary' ? '2.5' : '2'} px-${variant === 'primary' ? '4' : '3'} text-sm font-${variant === 'primary' ? 'semibold' : 'medium'} rounded-${variant === 'primary' ? 'lg' : 'md'} transition-all duration-${variant === 'primary' ? '300' : '200'} focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-slate-800 ${
            activeTab === tab.id ? activeClass : inactiveClass
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
