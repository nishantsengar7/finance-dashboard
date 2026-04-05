import React from 'react';
import {
  Sun,
  Moon,
  ChevronDown,
  User,
  ShieldCheck,
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';

const Header = () => {
  const { role, setRole, darkMode, toggleDarkMode } = useFinanceStore();

  const isAdmin = role === 'admin';

  const roleLabel = isAdmin ? 'Elevated Access' : 'Read Only Mode';

  const roleContainerClass = darkMode
    ? 'bg-slate-800 border-slate-700 hover:bg-slate-700'
    : 'bg-slate-50 border-slate-200 hover:bg-slate-100';

  const toggleButtonClass = darkMode
    ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700'
    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50';

  const switchRole = () => {
    setRole(isAdmin ? 'viewer' : 'admin');
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b px-6 py-4 backdrop-blur-md transition-colors ${darkMode
          ? 'border-slate-800 bg-slate-900/80'
          : 'border-slate-100 bg-white/80'
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div>
          <h1
            className={`text-2xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'
              }`}
          >
            Finance Dashboard
          </h1>

          <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
            {roleLabel}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={switchRole}
            className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 shadow-sm transition active:scale-95 ${roleContainerClass}`}
          >
            {isAdmin ? (
              <ShieldCheck size={14} className="text-emerald-500" />
            ) : (
              <User size={14} className="text-slate-400" />
            )}

            <span
              className={`text-[10px] font-semibold uppercase tracking-wider ${darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}
            >
              {role}
            </span>

            <ChevronDown size={14} className="text-slate-400" />
          </button>

          <button
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
            className={`rounded-lg border p-2 shadow-sm transition active:scale-95 ${toggleButtonClass}`}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;