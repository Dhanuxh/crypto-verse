import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchCoinMarketChart, fetchCoins, formatPrice } from '../api/coingecko';
import { SAMPLE_COINS, getSampleChartData } from '../api/sampleData';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from 'recharts';

const TIME_RANGES = [
  { label: '24H', days: 1 },
  { label: '7D', days: 7 },
  { label: '30D', days: 30 },
  { label: '90D', days: 90 },
  { label: '1Y', days: 365 },
];

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip-date">{label}</p>
      <p className="chart-tooltip-price">{formatPrice(payload[0].value)}</p>
    </div>
  );
}

export default function CoinDetail() {
  const { coinId } = useParams();
  const navigate = useNavigate();
  const [chartData, setChartData] = useState([]);
  const [coinInfo, setCoinInfo] = useState(null);
  const [selectedRange, setSelectedRange] = useState(7);
  const [loading, setLoading] = useState(true);
  const [usingSample, setUsingSample] = useState(false);

  // Fetch the coin info from markets endpoint, fall back to sample
  useEffect(() => {
    const loadCoinInfo = async () => {
      try {
        const allCoins = await fetchCoins(1, 50);
        const found = allCoins.find(c => c.id === coinId);
        if (found) setCoinInfo(found);
      } catch {
        // Use sample data for coin info
        const sampleCoin = SAMPLE_COINS.find(c => c.id === coinId);
        if (sampleCoin) setCoinInfo(sampleCoin);
      }
    };
    loadCoinInfo();
  }, [coinId]);

  // Fetch the chart data based on selected time range, fall back to sample
  useEffect(() => {
    const loadChart = async () => {
      setLoading(true);
      try {
        const data = await fetchCoinMarketChart(coinId, selectedRange);
        const formatted = data.prices.map(([timestamp, price]) => ({
          date: new Date(timestamp),
          price,
        }));
        setChartData(formatted);
        setUsingSample(false);
      } catch {
        // API failed — generate sample chart data
        const sampleData = getSampleChartData(coinId, selectedRange);
        const formatted = sampleData.prices.map(([timestamp, price]) => ({
          date: new Date(timestamp),
          price,
        }));
        setChartData(formatted);
        setUsingSample(true);
      } finally {
        setLoading(false);
      }
    };
    loadChart();
  }, [coinId, selectedRange]);

  // Format date labels for x-axis based on selected time range
  const formatDate = (date) => {
    if (!(date instanceof Date)) return '';
    if (selectedRange <= 1) {
      return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    }
    if (selectedRange <= 30) {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    return date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
  };

  // Determine chart color (green if price went up across chart, red otherwise)
  const isPositive = useMemo(() => {
    if (chartData.length < 2) return true;
    return chartData[chartData.length - 1].price >= chartData[0].price;
  }, [chartData]);

  const chartColor = isPositive ? '#00ffcc' : '#ff4444';

  // Compute price stats
  const stats = useMemo(() => {
    if (!chartData.length) return null;
    const prices = chartData.map(d => d.price);
    const high = Math.max(...prices);
    const low = Math.min(...prices);
    const first = prices[0];
    const last = prices[prices.length - 1];
    const changePercent = ((last - first) / first) * 100;
    return { high, low, changePercent };
  }, [chartData]);

  return (
    <div className="page-container fade-in">
      {/* Back button */}
      <button className="back-btn" onClick={() => navigate('/')} id="back-to-home">
        ← Back to all coins
      </button>

      {usingSample && (
        <div className="sample-banner">
          ⚠ Showing sample chart — couldn't reach the live API. Data is illustrative.
        </div>
      )}

      {/* Coin Header */}
      <div className="detail-header">
        {coinInfo && (
          <>
            <img src={coinInfo.image} alt={coinInfo.name} className="detail-coin-image" />
            <div className="detail-coin-text">
              <h1 className="detail-coin-name">{coinInfo.name}</h1>
              <span className="detail-coin-symbol">{coinInfo.symbol?.toUpperCase()}</span>
            </div>
            <div className="detail-price-block">
              <div className="detail-current-price">{formatPrice(coinInfo.current_price)}</div>
              <div className={`price-change ${coinInfo.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}`}>
                {coinInfo.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(coinInfo.price_change_percentage_24h)?.toFixed(2)}% (24h)
              </div>
            </div>
          </>
        )}
      </div>

      {/* Time range selector */}
      <div className="time-range-selector">
        {TIME_RANGES.map(({ label, days }) => (
          <button
            key={days}
            className={`range-btn ${selectedRange === days ? 'active' : ''}`}
            onClick={() => setSelectedRange(days)}
            id={`range-btn-${days}`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Chart area */}
      <div className="chart-wrapper">
        {loading ? (
          <div className="chart-loading">
            <div className="chart-loading-spinner" />
            <p>Loading chart data...</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={420}>
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={chartColor} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={chartColor} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                tick={{ fill: '#9ba1a6', fontSize: 12 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.08)' }}
                tickLine={false}
                minTickGap={40}
              />
              <YAxis
                tickFormatter={(v) => formatPrice(v)}
                tick={{ fill: '#9ba1a6', fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                domain={['auto', 'auto']}
                width={90}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.15)' }} />
              <Area
                type="monotone"
                dataKey="price"
                stroke={chartColor}
                strokeWidth={2.5}
                fill="url(#chartGradient)"
                dot={false}
                activeDot={{ r: 5, fill: chartColor, stroke: '#0a0a0f', strokeWidth: 2 }}
                isAnimationActive={true}
                animationDuration={800}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Stats cards */}
      {stats && (
        <div className="stat-cards">
          <div className="stat-card">
            <span className="stat-label">Period High</span>
            <span className="stat-value stat-high">{formatPrice(stats.high)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Period Low</span>
            <span className="stat-value stat-low">{formatPrice(stats.low)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Change</span>
            <span className={`stat-value ${stats.changePercent >= 0 ? 'stat-high' : 'stat-low'}`}>
              {stats.changePercent >= 0 ? '+' : ''}{stats.changePercent.toFixed(2)}%
            </span>
          </div>
          {coinInfo && (
            <>
              <div className="stat-card">
                <span className="stat-label">Market Cap</span>
                <span className="stat-value">${(coinInfo.market_cap / 1e9).toFixed(2)}B</span>
              </div>
              <div className="stat-card">
                <span className="stat-label">24h Volume</span>
                <span className="stat-value">${(coinInfo.total_volume / 1e9).toFixed(2)}B</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
