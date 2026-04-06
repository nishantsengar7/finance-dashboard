# Finance Dashboard

A professional, responsive, and interactive finance dashboard built using React. This project focuses on high-performance data visualization, seamless transaction management, and a robust role-based UI architecture, all driven by a modern state management layer.

The dashboard provides users with real-time financial insights, spending analytics, and administrative controls through a sleek, user-centric interface.

## Live Demo
🚀 **[View Live Demo](https://finance-dashboard-black-five.vercel.app/)**



## Tech Stack

- **Frontend Framework:** React.js (Vite)
- **Styling:** Tailwind CSS
- **State Management:** Zustand
- **Animations:** Framer Motion
- **Data Visualization:** Recharts
- **Icons:** Lucide React

## Features Implemented

### 📊 Dashboard Summary
- **Total Balance:** Real-time visibility into overall net worth.
- **Income & Expenses:** Dynamic tracking of cash flow.
- **Savings:** Visual indicators for financial progress.

### 📈 Advanced Charts
- **Account Growth:** interactive line charts visualizing balance trends over time.
- **Spending Distribution:** Comprehensive pie charts categorizing expenses for better budgeting.

### 📑 Transactions Management
- **Search & Filter:** Quickly locate specific records by description or category.
- **Sorting:** Organize data by date, amount, or type.
- **CSV Export:** Download transaction history for external reporting.
- **Admin Actions:** Specialized controls for privileged users to manage records.

### 🔐 Role-Based UI
- **Viewer Mode:** Read-only access to charts and summaries.
- **Admin Mode:** Full access to high-level actions, transaction editing, and system insights.

### 💡 Insights Panel
- **Key Metrics:** Highlights top expenses, savings rates, and Month-over-Month (MoM) growth.
- **Transaction Velocity:** Quick view of total activity within the current billing cycle.

### 🌙 Dark Mode & Personalization
- **Theme Toggle:** Seamless transition between Light and Dark modes with persistent user preferences.

### 📱 Fully Responsive Design
- Optimized for **Mobile, Tablet, and Desktop** views to ensure a consistent experience across all devices.

## Project Structure

```text
src/
├── assets/         # Static assets, images, and brand icons
├── components/     # Reusable UI components (Common, Layout, Charts)
├── data/           # Mock data and constants
├── pages/          # Main dashboard views and role-governed pages
├── store/          # Zustand store for global state management
├── utils/          # Helper functions and formatting logic
├── App.jsx         # Main application entry and routing
└── index.css       # Global styles and Tailwind configuration
```

- **components/**: Contains modular UI elements like the Sidebar, Header, and specific dashboard widgets.
- **store/**: Centralized logic for handling financial data, user roles, and theme states.
- **pages/**: High-level page components that orchestrate the layout and data flow.
- **utils/**: Shared utility functions for currency formatting, date manipulation, and data transformation.

## Development Approach

This project followed a modular "Engineering First" workflow to ensure code quality and scalability:

1.  **Phase 1: Foundation & UI Layout** – Established the core design system using Tailwind CSS and built the responsive shell.
2.  **Phase 2: Data Layer Integration** – Structured the data models and utility functions for financial calculations.
3.  **Phase 3: State Management** – Implemented Zustand for lightweight, high-performance state handling (avoiding prop-drilling).
4.  **Phase 4: Dynamic Interactions** – Integrated Framer Motion for smooth transitions and Recharts for interactive data visualization.
5.  **Phase 5: Responsiveness & UX** – Refined layouts for mobile devices and added micro-interactions for a premium feel.
6.  **Phase 6: Final Polish** – Conducted audit for accessibility, dark mode consistency, and performance optimization.

## Setup Instructions

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

1. **Clone the repository:**
   ```bash
   git clone <repo-link>
   ```

2. **Navigate to the project directory:**
   ```bash
   cd finance-dashboard
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## Final Notes

This project was built with **scalability and maintainability** at its core. By utilizing reusable components and a centralized state management pattern, the dashboard can easily be extended with real API integrations or additional modules (e.g., investment tracking). The codebase follows industry-standard naming conventions and is fully documented for ease of evaluation.
