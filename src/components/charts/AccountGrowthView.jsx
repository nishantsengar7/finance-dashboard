import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts"
import { useFinanceStore } from '../../store/useFinanceStore'

// Simple data fetcher - keeping it short since Zustand does the heavy lifting
const useAccountGrowthData = () => ({ 
  monthlyStats: useMemo(() => useFinanceStore.getState().getMonthlyTrendData(), []) 
});

// This is where the theme logic lives. we're being more explicit here to avoid 
// cluttering the render function with ternary hell.
const useAccountGrowthStyles = (isDarkTheme) => {
  return useMemo(() => {
    // Basic theme colors
    const surfaceColor = isDarkTheme ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100';
    const shadowEffect = isDarkTheme ? 'shadow-2xl shadow-slate-950/50' : 'shadow-sm';
    
    // Chart constants
    const axisColor = '#94a3b8'
    const accentTeal = "#06b6d4"

    return {
      wrapper: `border rounded-3xl p-6 flex flex-col h-[450px] transition-all duration-300 ${surfaceColor} ${shadowEffect}`,
      headerRow: "mb-8 flex justify-between items-center",
      titleText: `font-black text-xl tracking-tight ${isDarkTheme ? 'text-white' : 'text-slate-800'}`,
      subtitleText: "uppercase mt-1 text-xs font-bold tracking-widest text-slate-400",
      statusIndicatorRow: "gap-2 flex",
     activeStateDot: `bg-teal-500 rounded-full w-2.5 h-2.5 shadow-lg shadow-teal-500/20`,
      inactiveStateDot: 'bg-slate-200 rounded-full w-2.5 h-2.5',
      vizContainer: "w-full overflow-hidden flex-1",
      chartGridColor: isDarkTheme ? "#1e293b" : "#f1f5f9",
      chartAxisTickStyle: { fill: axisColor, fontSize: 10, fontWeight: 800 },
      chartTooltipContentStyle: {
        backgroundColor: isDarkTheme ? '#0f172a' : '#ffffff',
        border: 'none',
        borderRadius: '16px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        color: isDarkTheme ? '#ffffff' : '#000000'
      },
      accent: accentTeal
    };
  }, [isDarkTheme]);
};

/**
 * CustomGrowthTooltip
 * A bespoke tooltip component for the account growth trend chart.
 */
const CustomGrowthTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null

  return (
    <div className='p-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl'>
      <p className='text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1'>{label}</p>
      <div className='flex items-center gap-2'>
        <div className='w-2 h-2 rounded-full bg-teal-500' />
        <span className='text-sm font-black text-slate-800 dark:text-white'>
          {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(payload[0].value)}
        </span>
      </div>
    </div>
  )
}

// The main view. Just a clean shell that glues the data and styles together for the chart.
const AccountGrowthView = () => {
  const { darkMode } = useFinanceStore()
  const { monthlyStats } = useAccountGrowthData()
  const visualTheme = useAccountGrowthStyles(darkMode)

  return (
    <section className={visualTheme.wrapper}>
      <header className={visualTheme.headerRow}>
        <div>
          <h3 className={visualTheme.titleText}>
            Balance Trend
          </h3>
          <p className={visualTheme.subtitleText}>Cashflow Analytics</p>
        </div>
        <div className={visualTheme.statusIndicatorRow}>
          <div className={visualTheme.activeStateDot} />
          <div className={visualTheme.inactiveStateDot} />
        </div>
      </header>

      <main className={visualTheme.vizContainer}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthlyStats} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={visualTheme.chartGridColor} />
            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={visualTheme.chartAxisTickStyle}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={visualTheme.chartAxisTickStyle}
            />
            <Tooltip content={<CustomGrowthTooltip />} />
            <Area
              type="linear"
              dataKey="balance"
              stroke={visualTheme.accent}
              strokeWidth={4}
              fillOpacity={1}
              fill="url(#colorBalance)"
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </main>
    </section>
  );
};

export default AccountGrowthView
