// export const dummyStocks = [
//   {
//     symbol: 'AAPL',
//     name: 'Apple Inc.',
//     price: 150,
//     change: '+1.2%',
//     trend: 'Bullish',
//     history: [
//       { date: '2026-02-20', price: 145 },
//       { date: '2026-02-21', price: 147 },
//       { date: '2026-02-22', price: 150 },
//     ],
//   },
//   {
//     symbol: 'GOOGL',
//     name: 'Alphabet Inc.',
//     price: 2800,
//     change: '-0.5%',
//     trend: 'Bearish',
//     history: [
//       { date: '2026-02-20', price: 2820 },
//       { date: '2026-02-21', price: 2810 },
//       { date: '2026-02-22', price: 2800 },
//     ],
//   },
// ];


export const historicalData = [
  { date: "2026-02-20", close: 185, volume: 1200000 },
  { date: "2026-02-21", close: 188, volume: 1500000 },
  { date: "2026-02-22", close: 190, volume: 1700000 },
  { date: "2026-02-23", close: 187, volume: 1400000 },
  { date: "2026-02-24", close: 192, volume: 2000000 },
];

export const livePrice = {
  symbol: "AAPL",
  price: 192.45,
  change: 1.25,
  percent: 0.65,
  high: 195,
  low: 189,
};

export const trendPrediction = {
  trend: "Bullish",
  confidence: 0.72,
  explanation:
    "The stock shows increasing 20-day moving average and positive volume momentum. News sentiment is largely positive."
};

export const stockOptions = [
  { value: 'AAPL', label: 'Apple (AAPL)' },
  { value: 'MSFT', label: 'Microsoft (MSFT)' },
  { value: 'NVDA', label: 'NVIDIA (NVDA)' },
];

export const stockProfiles = {
  AAPL: {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 192.45,
    change: 1.25,
    percent: 0.65,
    high: 195.0,
    low: 189.0,
    trend: 'Bullish',
    confidence: 0.72,
    explanation:
      'Strong earnings outlook, resilient services growth, and improving momentum support a bullish setup.',
    history: [
      { date: '2026-02-20', close: 185, volume: 1200000 },
      { date: '2026-02-21', close: 188, volume: 1500000 },
      { date: '2026-02-22', close: 190, volume: 1700000 },
      { date: '2026-02-23', close: 187, volume: 1400000 },
      { date: '2026-02-24', close: 192, volume: 2000000 },
    ],
  },
  MSFT: {
    symbol: 'MSFT',
    name: 'Microsoft Corp.',
    price: 428.1,
    change: 2.04,
    percent: 0.48,
    high: 432.0,
    low: 421.8,
    trend: 'Bullish',
    confidence: 0.68,
    explanation:
      'Cloud demand remains robust and price continues to hold above key moving averages.',
    history: [
      { date: '2026-02-20', close: 417, volume: 980000 },
      { date: '2026-02-21', close: 421, volume: 1050000 },
      { date: '2026-02-22', close: 424, volume: 1100000 },
      { date: '2026-02-23', close: 423, volume: 1020000 },
      { date: '2026-02-24', close: 428, volume: 1150000 },
    ],
  },
  NVDA: {
    symbol: 'NVDA',
    name: 'NVIDIA Corp.',
    price: 965.35,
    change: -8.7,
    percent: -0.89,
    high: 979.5,
    low: 955.1,
    trend: 'Neutral',
    confidence: 0.55,
    explanation:
      'Momentum remains elevated but short-term profit taking suggests consolidation before next directional move.',
    history: [
      { date: '2026-02-20', close: 941, volume: 2200000 },
      { date: '2026-02-21', close: 953, volume: 2400000 },
      { date: '2026-02-22', close: 972, volume: 2600000 },
      { date: '2026-02-23', close: 974, volume: 2550000 },
      { date: '2026-02-24', close: 965, volume: 2450000 },
    ],
  },
};