import React, { useMemo } from 'react';
import {
  PieChart, Pie, Cell, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import { useFinanceStore } from '../../store/useFinanceStore';


const UI_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#ec4899'];

const SpendingDistribution = () => {
  const store = useFinanceStore();
  const rawData = store.getCategoryExpenseData();
  const isDark = store.darkMode === true;

  const toInr = (num) => `₹${Number(num).toLocaleString('en-IN')}`;


  const renderSegments = useMemo(() => {
    if (!rawData) return null;
    return rawData.map((_, i) => (
      <Cell key={`segment-id-${i}`} fill={UI_COLORS[i % UI_COLORS.length]} stroke="none" />
    ));
  }, [rawData]);


  return (
    <div className={`
      relative h-[450px] p-8 rounded-[2rem] border transition-all
      ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}
    `}>
      <div className="flex justify-between items-start mb-10">
        <aside>
          <h2 className={`text-xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>
            Categorical Split
          </h2>
          <span className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mt-1">
            Visualizing Expenditures
          </span>
        </aside>

        <div className={`h-2 w-2 rounded-full mt-2 ${isDark ? 'bg-slate-700' : 'bg-slate-200'}`} />
      </div>

      <div className="flex-1 w-full h-[300px]">
        {rawData && rawData.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={rawData}
                cx="50%"
                cy="42%"
                innerRadius={72}
                outerRadius={105}
                paddingAngle={6}
                dataKey="value"
                strokeWidth={0}
              >
                {renderSegments}
              </Pie>
              <Tooltip
                formatter={(v) => toInr(v)}
                contentStyle={{
                  background: isDark ? '#1e293b' : '#fff',
                  border: 'none',
                  borderRadius: '12px',
                  boxShadow: '0 10px 20px -5px rgba(0,0,0,0.2)'
                }}
              />
              <Legend
                verticalAlign="bottom"
                iconType="rect"
                iconSize={10}
                formatter={(val) => (
                  <span className="text-[10px] font-bold text-slate-500 uppercase px-1">
                    {val}
                  </span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-full items-center justify-center opacity-40">
            <p className="text-xs font-bold uppercase tracking-tighter">No records to display</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpendingDistribution;



