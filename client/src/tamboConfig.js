// example configuration for Tambo agent integration
// install the package first: npm install tambo-ai

import React from 'react';
import { TamboProvider } from 'tambo-ai';
import StockSelector from './components/StockSelector';
import PriceCard from './components/PriceCard';
import StockChart from './components/StockChart';
import NewsList from './components/NewsList';
import TrendCard from './components/TrendCard';

export const tamboComponents = {
  StockSelector,
  PriceCard,
  StockChart,
  NewsList,
  TrendCard,
};

export const TamboWrapper = ({ children }) => (
  <TamboProvider components={tamboComponents}>
    {children}
  </TamboProvider>
);
