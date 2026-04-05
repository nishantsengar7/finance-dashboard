import React, { useMemo } from 'react';
import {
  Target,
  TrendingUp,
  BarChart3,
  Calculator,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useFinanceStore } from '../store/useFinanceStore';

const InsightsPanel = () => {
  const {
    darkMode,
    getTopExpenseCategory,
    getSavingsRate,
    getMoMGrowth,
    getTransactionCount,
  } = useFinanceStore();

  const cards = useMemo(
    () => [
      {
        label: 'Top Expense',
        value: getTopExpenseCategory(),
        Icon: BarChart3,
        textClass: 'text-amber-500',
        bgClass: 'bg-amber-500/10',
      },
      {
        label: 'MoM Growth',
        value: `+${getMoMGrowth()}%`,
        Icon: TrendingUp,
        textClass: 'text-emerald-500',
        bgClass: 'bg-emerald-500/10',
      },
      {
        label: 'Savings Rate',
        value: `${getSavingsRate()}%`,
        Icon: Target,
        textClass: 'text-blue-500',
        bgClass: 'bg-blue-500/10',
      },
      {
        label: 'Total Ops',
        value: getTransactionCount(),
        Icon: Calculator,
        textClass: 'text-rose-500',
        bgClass: 'bg-rose-500/10',
      },
    ],
    [
      getTopExpenseCategory,
      getSavingsRate,
      getMoMGrowth,
      getTransactionCount,
    ]
  );

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 pb-10 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => {
        const { Icon } = card;

        return (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`flex items-center gap-4 rounded-3xl border p-5 transition ${darkMode
                ? 'border-slate-800 bg-slate-900 shadow-xl shadow-slate-950/40'
                : 'border-slate-100 bg-white shadow-sm hover:shadow-md'
              }`}
          >
            <div
              className={`rounded-2xl p-3 ${card.bgClass} ${card.textClass}`}
            >
              <Icon size={18} />
            </div>

            <div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {card.label}
              </p>

              <div
                className={`text-lg font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'
                  }`}
              >
                {card.value}
              </div>
            </div>
          </motion.div>
        );
      })}
    </section>
  );
};

export default InsightsPanel;