import React from 'react';
import Header from '../components/Header';
import SummaryCards from '../components/SummaryCards';
import ChartsSection from '../components/ChartsSection';
import TransactionsTable from '../components/TransactionsTable';
import InsightsPanel from '../components/InsightsPanel';
import { useFinanceStore } from '../store/useFinanceStore';

const Dashboard = () => {
  const { darkMode } = useFinanceStore();

  return (
    <div
      className={`min-h-screen transition-colors ${darkMode ? 'bg-slate-950' : 'bg-white'
        }`}
    >
      <Header />

      <main className="space-y-12 py-8">
        <SummaryCards />

        <ChartsSection />

        <TransactionsTable />

        <InsightsPanel />
      </main>
    </div>
  );
};

export default Dashboard;