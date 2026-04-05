import React from 'react';
import { formatCurrency, formatDate } from '../../utils/helpers';

const StatusBadge = ({ status }) => {
  const completed = status === 'Completed';

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${completed
          ? 'bg-emerald-50 text-emerald-600'
          : 'bg-amber-50 text-amber-600'
        }`}
    >
      <span
        className={`mr-2 h-1.5 w-1.5 rounded-full ${completed ? 'bg-emerald-500' : 'bg-amber-400'
          }`}
      />
      {status}
    </span>
  );
};

export const TransactionList = ({ transactions = [] }) => {
  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-100 bg-white shadow-sm">
      <table className="w-full border-collapse text-left">
        <thead className="border-b border-slate-100 bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          <tr>
            <th className="px-6 py-4">Source</th>
            <th className="px-6 py-4">Category</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4 text-right">Amount</th>
            <th className="px-6 py-4">Status</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-50">
          {transactions.map((item) => {
            const isExpense = item.amount < 0;

            return (
              <tr
                key={item.id}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="px-6 py-5 font-semibold text-slate-900">
                  {item.description}
                </td>

                <td className="px-6 py-5">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-[11px] font-semibold text-slate-500">
                    {item.category}
                  </span>
                </td>

                <td className="px-6 py-5 text-sm text-slate-400">
                  {formatDate(item.date)}
                </td>

                <td
                  className={`px-6 py-5 text-right font-bold ${isExpense ? 'text-rose-500' : 'text-emerald-500'
                    }`}
                >
                  {formatCurrency(item.amount)}
                </td>

                <td className="px-6 py-5">
                  <StatusBadge status={item.status} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};