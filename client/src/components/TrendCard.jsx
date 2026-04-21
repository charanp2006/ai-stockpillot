import React from 'react';

const TrendCard = ({ data }) => {
  const confidencePct = Math.round((data?.confidence || 0) * 100);
  const isBullish = (data?.trend || '').toLowerCase() === 'bullish';

  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Trend Prediction</p>
      <h3 className={`mt-2 text-2xl font-bold ${isBullish ? 'text-emerald-700' : 'text-rose-700'}`}>
        {data?.trend || 'Unknown'}
      </h3>

      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between text-sm text-slate-600">
          <span>Confidence</span>
          <span className="font-medium">{confidencePct}%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full ${isBullish ? 'bg-emerald-600' : 'bg-rose-600'}`}
            style={{ width: `${confidencePct}%` }}
          />
        </div>
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">
        {data?.explanation || 'No explanation available for this prediction.'}
      </p>
    </article>
  );
};

export default TrendCard;
