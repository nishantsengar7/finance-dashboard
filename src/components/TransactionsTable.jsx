import React from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Trash2,
  Plus,
  Inbox,
} from 'lucide-react';
import { useFinanceStore } from '../store/useFinanceStore';

const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

const formatAmount = (amount, type) =>
  `${type === 'income' ? '+' : '-'}₹${amount.toLocaleString()}`;

const TransactionsTable = () => {
  const {
    role,
    searchQuery,
    setSearchQuery,
    selectedFilter,
    setFilter,
    sortOption,
    setSortOption,
    getVisibleTransactions,
    deleteTransaction,
    darkMode,
  } = useFinanceStore();

  const rows = getVisibleTransactions();

  const exportCsv = () => {
    if (!rows.length) return;

    const csvRows = [
      ['Date', 'Description', 'Category', 'Amount', 'Type'],
      ...rows.map((item) => [
        item.date,
        item.description,
        item.category,
        item.amount,
        item.type,
      ]),
    ];

    const csvText = csvRows.map((row) => row.join(',')).join('\n');

    const blob = new Blob([csvText], {
      type: 'text/csv;charset=utf-8;',
    });

    const fileUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = fileUrl;
    link.download = `transactions_${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mx-auto max-w-7xl px-6 pb-10"
    >
      <div
        className={`overflow-hidden rounded-3xl border shadow-sm ${darkMode
            ? 'border-slate-800 bg-slate-900'
            : 'border-slate-100 bg-white'
          }`}
      >
        <header
          className={`border-b p-6 ${darkMode ? 'border-slate-800' : 'border-slate-100'
            }`}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-3">
              <h3
                className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'
                  }`}
              >
                Recent Transactions
              </h3>

              {role === 'admin' && (
                <button className="rounded-full bg-emerald-500 p-1.5 text-white">
                  <Plus size={14} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={searchQuery}
                  onChange={(e) =>
                    setSearchQuery(e.target.value)
                  }
                  placeholder="Search..."
                  className={`rounded-xl border py-2 pl-10 pr-4 text-sm ${darkMode
                      ? 'border-slate-700 bg-slate-800 text-white'
                      : 'border-slate-100 bg-slate-50'
                    }`}
                />
              </div>

              <select
                value={selectedFilter}
                onChange={(e) => setFilter(e.target.value)}
                className="rounded-xl border px-4 py-2 text-sm"
              >
                <option value="all">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <select
                value={sortOption}
                onChange={(e) =>
                  setSortOption(e.target.value)
                }
                className="rounded-xl border px-4 py-2 text-sm"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="highest">Highest</option>
                <option value="lowest">Lowest</option>
              </select>
            </div>
          </div>
        </header>

        {rows.length ? (
          <div className="overflow-x-auto">
            <table className="min-w-[700px] w-full">
              <thead>
                <tr className="text-left text-xs uppercase text-slate-400">
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Description</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4 text-right">Amount</th>
                  <th className="px-6 py-4 text-center">Type</th>
                  {role === 'admin' && (
                    <th className="px-6 py-4 text-center">
                      Action
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {rows.slice(0, 10).map((item) => (
                  <tr
                    key={item.id}
                    className="border-t border-slate-100"
                  >
                    <td className="px-6 py-5 text-sm text-slate-400">
                      {formatDate(item.date)}
                    </td>

                    <td className="px-6 py-5 font-medium">
                      {item.description}
                    </td>

                    <td className="px-6 py-5">
                      {item.category}
                    </td>

                    <td
                      className={`px-6 py-5 text-right font-bold ${item.type === 'income'
                          ? 'text-emerald-500'
                          : 'text-slate-800'
                        }`}
                    >
                      {formatAmount(
                        item.amount,
                        item.type
                      )}
                    </td>

                    <td className="px-6 py-5 text-center">
                      {item.type}
                    </td>

                    {role === 'admin' && (
                      <td className="px-6 py-5 text-center">
                        <button
                          onClick={() =>
                            deleteTransaction(item.id)
                          }
                          className="text-rose-500"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-20">
            <Inbox size={40} className="text-slate-300" />
            <p className="text-sm text-slate-400">
              No transactions found
            </p>
          </div>
        )}

        <div className="border-t p-5 text-center">
          <button
            onClick={exportCsv}
            className="text-xs font-semibold text-emerald-500"
          >
            Export CSV
          </button>
        </div>
      </div>
    </motion.section>
  );
};

export default TransactionsTable;