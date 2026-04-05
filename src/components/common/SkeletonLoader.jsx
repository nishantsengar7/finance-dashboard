import React from 'react';

const LoaderBlock = ({ className = '' }) => {
  return (
    <div
      className={`rounded-xl bg-slate-200 animate-pulse ${className}`}
    />
  );
};

export const CardLoader = () => {
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <LoaderBlock className="h-10 w-10" />
        <LoaderBlock className="h-5 w-14" />
      </div>

      <LoaderBlock className="mb-3 h-3 w-20" />
      <LoaderBlock className="h-8 w-28" />
    </div>
  );
};

export const ChartLoader = () => {
  return (
    <div className="h-[430px] rounded-3xl border border-slate-100 bg-white p-7 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <LoaderBlock className="h-6 w-40" />
        <LoaderBlock className="h-4 w-10 rounded-full" />
      </div>

      <LoaderBlock className="h-[320px] w-full rounded-2xl" />
    </div>
  );
};

export const TableLoader = () => {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
        <div className="border-b border-slate-50 p-6">
          <LoaderBlock className="mb-4 h-8 w-56" />

          <div className="flex gap-3">
            <LoaderBlock className="h-9 w-40" />
            <LoaderBlock className="h-9 w-28" />
            <LoaderBlock className="h-9 w-28" />
          </div>
        </div>

        <div className="space-y-3 p-6">
          {Array.from({ length: 5 }).map((_, idx) => (
            <LoaderBlock key={idx} className="h-14 w-full rounded-xl" />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoaderBlock;