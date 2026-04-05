import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  Wallet,
  CreditCard,
  PiggyBank,
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';

const formatInr = (amount) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const SummaryCards = () => {
  const { getSummaryStats, darkMode } = useFinanceStore();
  const { totalBalance, totalIncome, totalExpenses, savings } =
    getSummaryStats();

  const summaryItems = useMemo(
    () => [
      {
        key: 'balance',
        label: 'Total Balance',
        value: formatInr(totalBalance),
        change: '+12.5%',
        Icon: Wallet,
        positive: true,
      },
      {
        key: 'income',
        label: 'Total Income',
        value: formatInr(totalIncome),
        change: '+8.2%',
        Icon: IndianRupee,
        positive: true,
      },
      {
        key: 'expenses',
        label: 'Total Expenses',
        value: formatInr(totalExpenses),
        change: '-2.4%',
        Icon: CreditCard,
        positive: false,
      },
      {
        key: 'savings',
        label: 'Savings',
        value: formatInr(savings),
        change: '+15.0%',
        Icon: PiggyBank,
        positive: true,
      },
    ],
    [totalBalance, totalIncome, totalExpenses, savings]
  );

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 sm:grid-cols-2 lg:grid-cols-4">
      {summaryItems.map((item, index) => {
        const TrendIcon = item.positive
          ? TrendingUp
          : TrendingDown;

        const MainIcon = item.Icon;

        return (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className={`rounded-3xl border p-6 transition ${darkMode
                ? 'border-slate-800 bg-slate-900 shadow-xl'
                : 'border-slate-100 bg-white shadow-sm hover:shadow-md'
              }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <div
                className={`rounded-2xl p-3 ${darkMode
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-slate-50 text-slate-800'
                  }`}
              >
                <MainIcon size={20} />
              </div>

              <div
                className={`flex items-center gap-1 text-xs font-bold ${item.positive
                    ? 'text-emerald-500'
                    : 'text-rose-500'
                  }`}
              >
                <TrendIcon size={12} />
                {item.change}
              </div>
            </div>

            <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {item.label}
            </p>

            <div
              className={`text-2xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-slate-900'
                }`}
            >
              {item.value}
            </div>

            <p className="mt-1 text-[10px] font-medium uppercase tracking-wide text-slate-400">
              Updated from live data
            </p>
          </motion.div>
        );
      })}
    </section>
  );
};

export default SummaryCards;