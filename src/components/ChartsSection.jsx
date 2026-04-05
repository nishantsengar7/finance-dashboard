import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import AccountGrowthView from './charts/AccountGrowthView';
import SpendingDistribution from './charts/SpendingDistribution';

const ChartsSection = () => {
  const [currentChart, setCurrentChart] = useState(0);

  const chartViews = useMemo(
    () => [
      {
        key: 'growth',
        element: <AccountGrowthView />,
      },
      {
        key: 'spending',
        element: <SpendingDistribution />,
      },
    ],
    []
  );

  const goNext = () => {
    setCurrentChart((prev) =>
      prev === chartViews.length - 1 ? 0 : prev + 1
    );
  };

  const goPrev = () => {
    setCurrentChart((prev) =>
      prev === 0 ? chartViews.length - 1 : prev - 1
    );
  };

  return (
    <section className="mx-auto max-w-7xl overflow-hidden px-6">
      {/* Desktop layout */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-2">
        {chartViews.map((chart, index) => (
          <motion.div
            key={chart.key}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            viewport={{ once: true }}
          >
            {chart.element}
          </motion.div>
        ))}
      </div>

      {/* Mobile / tablet carousel */}
      <div className="relative lg:hidden">
        <div className="pointer-events-none absolute top-1/2 z-10 flex w-full -translate-y-1/2 justify-between px-2">
          <button
            onClick={goPrev}
            aria-label="Previous chart"
            className="pointer-events-auto rounded-full border border-slate-100 bg-white/90 p-2 shadow-md transition active:scale-95"
          >
            <ChevronLeft size={18} className="text-slate-600" />
          </button>

          <button
            onClick={goNext}
            aria-label="Next chart"
            className="pointer-events-auto rounded-full border border-slate-100 bg-white/90 p-2 shadow-md transition active:scale-95"
          >
            <ChevronRight size={18} className="text-slate-600" />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={chartViews[currentChart].key}
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -80 }}
            transition={{ duration: 0.35 }}
          >
            {chartViews[currentChart].element}
          </motion.div>
        </AnimatePresence>

        <div className="mt-5 flex justify-center gap-2">
          {chartViews.map((chart, index) => (
            <button
              key={chart.key}
              onClick={() => setCurrentChart(index)}
              className={`rounded-full transition-all ${currentChart === index
                  ? 'h-1.5 w-8 bg-emerald-500'
                  : 'h-1.5 w-2 bg-slate-300'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChartsSection;