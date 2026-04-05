import React from 'react';
import Dashboard from './pages/Dashboard';
import { useFinanceStore } from './store/useFinanceStore';

/**
 * Main App Entry Point.
 * Implements global dark mode and renders the Interactive Dashboard.
 */
function App() {
  const { darkMode } = useFinanceStore();

  return (
    <div className={`${darkMode ? 'dark' : ''}`}>
      <Dashboard />
    </div>
  );
}

export default App;
