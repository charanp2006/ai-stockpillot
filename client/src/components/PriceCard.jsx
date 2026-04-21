import React from 'react';

const PriceCard = ({ data, companyName }) => {
  const isPositive = (data?.change || 0) >= 0;
  const sign = isPositive ? '+' : '';

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Live Price</p>
      <h2 className="mt-2 text-lg font-semibold text-slate-900">
        {companyName || data?.symbol || 'Unknown Stock'}
      </h2>
      <p className="mt-3 text-3xl font-bold">${Number(data?.price || 0).toFixed(2)}</p>
      <p className={`mt-1 text-sm font-medium ${isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
        {sign}
        {Number(data?.change || 0).toFixed(2)} ({sign}
        {Number(data?.percent || 0).toFixed(2)}%)
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-slate-500">Day High</p>
          <p className="font-semibold">${Number(data?.high || 0).toFixed(2)}</p>
        </div>
        <div className="rounded-lg bg-slate-50 p-3">
          <p className="text-slate-500">Day Low</p>
          <p className="font-semibold">${Number(data?.low || 0).toFixed(2)}</p>
        </div>
      </div>
    </article>
  );
};

export default PriceCard;
