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