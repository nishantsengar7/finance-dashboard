/**
 * Calculates summary statistics based on the transactions list.
 */
export const calculateSummaryStats = (transactions) => {
  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpenses;
  const savings = totalBalance * 0.2; // Mock logic: 20% of balance

  return {
    totalBalance,
    totalIncome,
    totalExpenses,
    savings,
  };
};

/**
 * Returns month-to-month balance trend data for line charts.
 */
export const getMonthlyTrendData = (transactions) => {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const monthlyData = {};

  transactions.forEach((t) => {
    const monthIndex = new Date(t.date).getMonth();
    const monthName = months[monthIndex];
    
    if (!monthlyData[monthName]) {
      monthlyData[monthName] = 0;
    }
    
    // Increment month balance
    monthlyData[monthName] += (t.type === "income" ? t.amount : -t.amount);
  });

  // Calculate cumulative balance over months
  let runningBalance = 0;
  return months
    .filter(m => monthlyData[m] !== undefined)
    .map((month) => {
      runningBalance += monthlyData[month];
      return {
        month,
        balance: runningBalance,
      };
    });
};

/**
 * Returns expense data grouped by category for pie charts.
 */
export const getCategoryExpenseData = (transactions) => {
  const categories = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      if (!categories[t.category]) {
        categories[t.category] = 0;
      }
      categories[t.category] += t.amount;
    });

  return Object.keys(categories).map((cat) => ({
    name: cat,
    value: categories[cat],
  }));
};
