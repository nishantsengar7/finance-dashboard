import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { transactions as initialTransactions } from '../data/mockTransactions';

/**
 * Enhanced Finance Store with LocalStorage Persistence and Dynamic Insights.
 */
export const useFinanceStore = create(
  persist(
    (set, get) => ({
      // --- State ---
      transactions: initialTransactions,
      role: 'viewer', // 'viewer' | 'admin'
      searchQuery: '',
      selectedFilter: 'all', // 'all' | 'income' | 'expense' | 'Salary' | 'Food' | ...
      sortOption: 'newest', // 'newest' | 'oldest' | 'highest' | 'lowest'
      darkMode: false,

      // --- Actions ---
      setRole: (role) => set({ role }),
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setFilter: (selectedFilter) => set({ selectedFilter }),
      setSortOption: (sortOption) => set({ sortOption }),
      toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),

      addTransaction: (transaction) => {
        if (get().role !== 'admin') return;
        set((state) => ({
          transactions: [transaction, ...state.transactions],
        }));
      },

      deleteTransaction: (id) => {
        if (get().role !== 'admin') return;
        set((state) => ({
          transactions: state.transactions.filter((t) => t.id !== id),
        }));
      },

      // --- Derived Data / Selectors ---
      
      getVisibleTransactions: () => {
        const { transactions, searchQuery, selectedFilter, sortOption } = get();
        let filtered = [...transactions];

        if (selectedFilter !== 'all') {
          if (selectedFilter === 'income' || selectedFilter === 'expense') {
            filtered = filtered.filter((t) => t.type === selectedFilter);
          } else {
            filtered = filtered.filter((t) => t.category === selectedFilter);
          }
        }

        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (t) =>
              t.description.toLowerCase().includes(q) ||
              t.category.toLowerCase().includes(q) ||
              t.date.includes(q)
          );
        }

        filtered.sort((a, b) => {
          if (sortOption === 'newest') return new Date(b.date) - new Date(a.date);
          if (sortOption === 'oldest') return new Date(a.date) - new Date(b.date);
          if (sortOption === 'highest') return b.amount - a.amount;
          if (sortOption === 'lowest') return a.amount - b.amount;
          return 0;
        });

        return filtered;
      },

      getSummaryStats: () => {
        const { transactions } = get();
        const totalIncome = transactions
          .filter((t) => t.type === 'income')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalExpenses = transactions
          .filter((t) => t.type === 'expense')
          .reduce((sum, t) => sum + t.amount, 0);
        const totalBalance = totalIncome - totalExpenses;
        const savings = totalBalance * 0.2;

        return { totalBalance, totalIncome, totalExpenses, savings };
      },

      getMonthlyTrendData: () => {
        const { transactions } = get();
        const months = ['Jan', 'Feb', 'Mar', 'Apr'];

        // Use reduce to build the months array while maintaining a running balance internally
        return months.reduce((acc, month, index) => {
          const prevBalance = acc.length > 0 ? acc[acc.length - 1].balance : 0;
          const net = transactions
            .filter((t) => new Date(t.date).getMonth() === index)
            .reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0);

          acc.push({ month, balance: prevBalance + net });
          return acc;
        }, []);
      },

      getCategoryExpenseData: () => {
        const { transactions } = get();

        // Refactor from .forEach() pattern to a pure .reduce() for category aggregation
        const cats = transactions
          .filter((t) => t.type === 'expense')
          .reduce((acc, t) => ({
            ...acc,
            [t.category]: (acc[t.category] || 0) + t.amount
          }), {});

        return Object.keys(cats).map((name) => ({ name, value: cats[name] }));
      },

      // --- New Phase 5 Insights ---

      getTopExpenseCategory: () => {
        const data = get().getCategoryExpenseData();
        return data.length ? data.sort((a, b) => b.value - a.value)[0].name : "N/A";
      },

      getSavingsRate: () => {
        const { totalIncome, totalExpenses } = get().getSummaryStats();
        if (totalIncome === 0) return 0;
        return ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1);
      },

      getMoMGrowth: () => {
        const data = get().getMonthlyTrendData();
        if (data.length < 2) return 0;
        const prev = data[data.length - 2].balance;
        const curr = data[data.length - 1].balance;
        if (prev === 0) return 0;
        return (((curr - prev) / prev) * 100).toFixed(1);
      },

      getTransactionCount: () => get().transactions.length,
    }),
    {
      name: 'finance-dashboard-storage',
    }
  )
);
