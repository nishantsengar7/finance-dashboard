import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const PortfolioOverlay = ({ active, payload }) => {
  if (!active || !payload?.[0]) return null;

  return (
    <div className="bg-white p-3 rounded-2xl border border-slate-100 shadow-2xl">
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter mb-1">
        Trend Value
      </p>
      <p className="text-sm font-extrabold text-slate-900">
        {new Intl.NumberFormat('en-US', {
          style: 'currency',
          currency: 'USD'
        }).format(payload[0].value)}
      </p>
    </div>
  );
};

export const FinanceChart = ({ data = [] }) => {

  const ui = useMemo(() => ({
    card: "h-[450px] w-full p-8 bg-white rounded-[2rem] border border-slate-50 shadow-lg shadow-slate-200/40 flex flex-col",
    accent: "#10b981",
    grid: "#f8fafc"
  }), []);

  if (!Array.isArray(data) || data.length === 0) {
    return <div className={ui.card}>No data available for trend analysis.</div>;
  }

  return (
    <section className={ui.card}>
      <header className="flex flex-wrap items-center justify-between gap-4 mb-12">
        <aside>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
            Active Portfolio Trend
          </h2>
          <div className="h-1 w-8 bg-emerald-400 mt-1 rounded-full" />
        </aside>

        <nav className="flex items-center gap-5">
          <div className="flex items-center gap-2 grayscale">
            <span className="h-2 w-2 rounded-full bg-emerald-500 opacity-40" />
            <span className="text-[10px] font-bold text-slate-400 uppercase">Projected</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-slate-800" />
            <span className="text-[10px] font-bold text-slate-500 uppercase">Actual</span>
          </div>
        </nav>
      </header>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 0, right: 5, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="fadeEmerald" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={ui.accent} stopOpacity={0.18} />
                <stop offset="100%" stopColor={ui.accent} stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="10 10"
              vertical={false}
              stroke={ui.grid}
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#cbd5e1', fontSize: 10, fontWeight: 700 }}
              dy={15}
            />

            <YAxis hide />

            <Tooltip
              content={<PortfolioOverlay />}
              cursor={{ stroke: '#f1f5f9', strokeWidth: 2 }}
            />

            <Area
              type="monotoneX"
              dataKey="amount"
              stroke={ui.accent}
              strokeWidth={3.5}
              fill="url(#fadeEmerald)"
              animationBegin={300}
              activeDot={{ r: 5, strokeWidth: 0, fill: '#1e293b' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default FinanceChart;
