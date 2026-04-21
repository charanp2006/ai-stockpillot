import React from 'react';

const sentimentClass = {
  Positive: 'bg-emerald-100 text-emerald-700',
  Neutral: 'bg-slate-100 text-slate-700',
  Negative: 'bg-rose-100 text-rose-700',
};

const NewsList = ({ items = [] }) => {
  return (
    <article className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h3 className="mb-4 text-lg font-semibold text-slate-900">Latest News</h3>

      {items.length === 0 ? (
        <p className="text-sm text-slate-600">No news available.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item, idx) => {
            const tone = sentimentClass[item.sentiment] || sentimentClass.Neutral;

            return (
              <li key={`${item.title}-${idx}`} className="rounded-lg border border-slate-200 p-3">
                <div className="mb-2 flex items-center gap-2">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${tone}`}>
                    {item.sentiment || 'Neutral'}
                  </span>
                  <span className="text-xs text-slate-500">{item.source || 'Unknown source'}</span>
                  <span className="text-xs text-slate-400">{item.time || 'Unknown time'}</span>
                </div>
                <p className="text-sm font-medium text-slate-900">{item.title || 'Untitled news item'}</p>
              </li>
            );
          })}
        </ul>
      )}
    </article>
  );
};

export default NewsList;
