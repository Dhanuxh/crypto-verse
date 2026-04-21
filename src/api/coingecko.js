const BASE_URL = 'https://api.coingecko.com/api/v3';

// Helper function to fetch and automatically parse JSON
const fetchJSON = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
};

// Fetch coins list with sparkline for mini-charts on home page
export const fetchCoins = (page = 1, perPage = 10) =>
  fetchJSON(
    `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=true&price_change_percentage=1h%2C24h%2C7d`
  );

// Fetch detailed market chart data for a specific coin (used on the detail page)
export const fetchCoinMarketChart = (coinId, days = 7) =>
  fetchJSON(
    `${BASE_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=${days}`
  );

// Helper function to format the price attractively with decimals
export const formatPrice = (price) => {
  if (price == null) return '—';
  if (price >= 1) return `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  if (price >= 0.01) return `$${price.toFixed(4)}`;
  return `$${price.toFixed(8)}`;
};
