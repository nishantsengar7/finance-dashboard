import React from 'react';

const badgeStyles = {
  success: 'bg-emerald-50 text-emerald-600',
  warning: 'bg-rose-50 text-rose-600',
  info: 'bg-blue-50 text-blue-600',
  default: 'bg-slate-50 text-slate-500',
};

const Card = ({ title, value, change, type = 'info', children }) => {
  const badgeClass = badgeStyles[type] || badgeStyles.default;

  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 transition duration-300 hover:shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          {title}
        </p>

        {change ? (
          <span
            className={`rounded-lg px-2 py-1 text-[10px] font-semibold uppercase ${badgeClass}`}
          >
            {change}
          </span>
        ) : null}
      </div>

      {value ? (
        <div className="text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </div>
      ) : null}

      {children && <div className="mt-4">{children}</div>}

      <div className="absolute bottom-0 right-0 h-20 w-20 rounded-full opacity-10 blur-2xl bg-slate-100" />
    </div>
  );
};

export default Card;