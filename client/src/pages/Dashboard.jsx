import React, { useMemo, useState } from 'react';
import StockSelector from '../components/StockSelector';
import PriceCard from '../components/PriceCard';
import StockChart from '../components/StockChart';
import TrendCard from '../components/TrendCard';
import NewsList from '../components/NewsList';
import { news } from '../data/dummyNews';
import {
  historicalData,
  livePrice,
  stockOptions,
  stockProfiles,
  trendPrediction,
} from '../data/dummyStock';

const Dashboard = () => {
  const [selectedSymbol, setSelectedSymbol] = useState(stockOptions[0]?.value || 'AAPL');

  const selectedProfile = useMemo(() => {
    return stockProfiles[selectedSymbol] || stockProfiles.AAPL;
  }, [selectedSymbol]);

  const selectedPrice = useMemo(() => {
    if (!selectedProfile) {
      return livePrice;
    }

    return {
      symbol: selectedProfile.symbol,
      price: selectedProfile.price,
      change: selectedProfile.change,
      percent: selectedProfile.percent,
      high: selectedProfile.high,
      low: selectedProfile.low,
    };
  }, [selectedProfile]);

  const selectedTrend = useMemo(() => {
    if (!selectedProfile) {
      return trendPrediction;
    }

    return {
      trend: selectedProfile.trend,
      confidence: selectedProfile.confidence,
      explanation: selectedProfile.explanation,
    };
  }, [selectedProfile]);

  const selectedHistory = selectedProfile?.history || historicalData;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">AI Stock Pilot</h1>
          <p className="mt-2 text-sm text-slate-600">
            Monitor price action, trend predictions, and market headlines from one dashboard.
          </p>
        </header>

        <div className="mb-6 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
          <StockSelector
            options={stockOptions}
            value={selectedSymbol}
            onChange={(event) => setSelectedSymbol(event.target.value)}
          />
        </div>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <PriceCard data={selectedPrice} companyName={selectedProfile?.name} />
          <TrendCard data={selectedTrend} />
          <div className="md:col-span-2">
            <StockChart data={selectedHistory} symbol={selectedSymbol} />
          </div>
          <div className="md:col-span-2">
            <NewsList items={news} />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Dashboard;
