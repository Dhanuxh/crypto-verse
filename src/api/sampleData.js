// ====================================================
// Sample / fallback data shown when the API is unreachable
// (e.g. no internet). Prices are illustrative only.
// ====================================================

// Helper: generate a realistic-looking sparkline from a base price
function generateSparkline(base, volatility = 0.04, points = 168) {
  const prices = [base];
  for (let i = 1; i < points; i++) {
    const change = 1 + (Math.random() - 0.48) * volatility;
    prices.push(prices[i - 1] * change);
  }
  return prices;
}

// Helper: generate detailed chart data (timestamps + prices) for the detail page
function generateChartData(base, days, volatility = 0.03) {
  const now = Date.now();
  const msPerPoint = (days * 24 * 60 * 60 * 1000) / 200;
  const data = [];
  let price = base * (1 - volatility * 3); // start a bit lower
  for (let i = 0; i <= 200; i++) {
    const change = 1 + (Math.random() - 0.47) * volatility;
    price = price * change;
    data.push([now - (200 - i) * msPerPoint, price]);
  }
  return data;
}

export const SAMPLE_COINS = [
  {
    id: 'bitcoin',
    symbol: 'btc',
    name: 'Bitcoin',
    image: 'https://assets.coingecko.com/coins/images/1/large/bitcoin.png',
    current_price: 84521.30,
    price_change_percentage_24h: 2.14,
    market_cap: 1670000000000,
    total_volume: 38200000000,
    sparkline_in_7d: { price: generateSparkline(84521) },
  },
  {
    id: 'ethereum',
    symbol: 'eth',
    name: 'Ethereum',
    image: 'https://assets.coingecko.com/coins/images/279/large/ethereum.png',
    current_price: 1589.42,
    price_change_percentage_24h: -1.08,
    market_cap: 191000000000,
    total_volume: 15600000000,
    sparkline_in_7d: { price: generateSparkline(1589) },
  },
  {
    id: 'tether',
    symbol: 'usdt',
    name: 'Tether',
    image: 'https://assets.coingecko.com/coins/images/325/large/Tether.png',
    current_price: 1.00,
    price_change_percentage_24h: 0.01,
    market_cap: 144000000000,
    total_volume: 52000000000,
    sparkline_in_7d: { price: generateSparkline(1.0, 0.002) },
  },
  {
    id: 'ripple',
    symbol: 'xrp',
    name: 'XRP',
    image: 'https://assets.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png',
    current_price: 2.09,
    price_change_percentage_24h: 3.42,
    market_cap: 121000000000,
    total_volume: 4200000000,
    sparkline_in_7d: { price: generateSparkline(2.09) },
  },
  {
    id: 'binancecoin',
    symbol: 'bnb',
    name: 'BNB',
    image: 'https://assets.coingecko.com/coins/images/825/large/bnb-icon2_2x.png',
    current_price: 591.78,
    price_change_percentage_24h: 0.87,
    market_cap: 85400000000,
    total_volume: 1800000000,
    sparkline_in_7d: { price: generateSparkline(591) },
  },
  {
    id: 'solana',
    symbol: 'sol',
    name: 'Solana',
    image: 'https://assets.coingecko.com/coins/images/4128/large/solana.png',
    current_price: 132.64,
    price_change_percentage_24h: 4.21,
    market_cap: 68500000000,
    total_volume: 3900000000,
    sparkline_in_7d: { price: generateSparkline(132) },
  },
  {
    id: 'usd-coin',
    symbol: 'usdc',
    name: 'USDC',
    image: 'https://assets.coingecko.com/coins/images/6319/large/usdc.png',
    current_price: 1.00,
    price_change_percentage_24h: 0.00,
    market_cap: 60700000000,
    total_volume: 8400000000,
    sparkline_in_7d: { price: generateSparkline(1.0, 0.001) },
  },
  {
    id: 'dogecoin',
    symbol: 'doge',
    name: 'Dogecoin',
    image: 'https://assets.coingecko.com/coins/images/5/large/dogecoin.png',
    current_price: 0.1572,
    price_change_percentage_24h: -2.35,
    market_cap: 23400000000,
    total_volume: 1100000000,
    sparkline_in_7d: { price: generateSparkline(0.157, 0.06) },
  },
  {
    id: 'cardano',
    symbol: 'ada',
    name: 'Cardano',
    image: 'https://assets.coingecko.com/coins/images/975/large/cardano.png',
    current_price: 0.6284,
    price_change_percentage_24h: 1.56,
    market_cap: 22100000000,
    total_volume: 620000000,
    sparkline_in_7d: { price: generateSparkline(0.628, 0.05) },
  },
  {
    id: 'tron',
    symbol: 'trx',
    name: 'TRON',
    image: 'https://assets.coingecko.com/coins/images/1094/large/tron-logo.png',
    current_price: 0.2453,
    price_change_percentage_24h: 0.62,
    market_cap: 21200000000,
    total_volume: 530000000,
    sparkline_in_7d: { price: generateSparkline(0.245, 0.04) },
  },
];

// Base prices per coin for generating detail-page charts
const BASE_PRICES = {};
SAMPLE_COINS.forEach(c => { BASE_PRICES[c.id] = c.current_price; });

/**
 * Returns sample chart data in the same format as CoinGecko's /market_chart endpoint:
 *   { prices: [[timestamp, price], ...] }
 */
export function getSampleChartData(coinId, days = 7) {
  const base = BASE_PRICES[coinId] || 100;
  const volatility = base < 2 ? 0.005 : 0.03;
  return { prices: generateChartData(base, days, volatility) };
}
