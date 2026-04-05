import { create } from 'zustand';
import { mockTransactions } from '../data/mockTransactions';

/**
 * Zustand store for managing the finance application state.
 */
export const useFinanceStore = create((set) => ({
  transactions: mockTransactions,
  isLoading: false,
  error: null,

  /**
   * Adds a new transaction to the list.
   * @param {Object} transaction 
   */
  addTransaction: (transaction) => set((state) => ({
    transactions: [transaction, ...state.transactions],
  })),

  /**
   * Removes a transaction by ID.
   * @param {string} id 
   */
  removeTransaction: (id) => set((state) => ({
    transactions: state.transactions.filter(t => t.id !== id),
  })),

  /**
   * Calculates the total balance.
   */
  getTotalBalance: () => {
    const { transactions } = useFinanceStore.getState();
    return transactions.reduce((sum, t) => sum + (t.type === 'Income' ? t.amount : -Math.abs(t.amount)), 0);
  },

  /**
   * Filters transactions based on a query or category.
   */
  filterTransactions: (query) => {
    // This could also be a separate state variable for active filters.
    return mockTransactions.filter(t => 
      t.description.toLowerCase().includes(query.toLowerCase()) || 
      t.category.toLowerCase().includes(query.toLowerCase())
    );
  }
}));
