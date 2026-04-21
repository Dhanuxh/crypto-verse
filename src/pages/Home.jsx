import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchCoins, formatPrice } from '../api/coingecko';
import { SAMPLE_COINS } from '../api/sampleData';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

export default function Home() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [usingSample, setUsingSample] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await fetchCoins(1, 10);
        setCoins(data);
        setUsingSample(false);
      } catch {
        // API failed (no internet, rate-limited, etc.) — use sample data
        setCoins(SAMPLE_COINS);
        setUsingSample(true);
      } finally {
        setLoading(false);
      }
    };
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="loading">Loading prices...</div>;

  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Top 10 Cryptocurrencies</h1>
      <p className="page-subtitle">Click any coin to view its price chart.</p>

      {usingSample && (
        <div className="sample-banner">
          ⚠ Showing sample data — couldn't reach the live API. Prices are illustrative.
        </div>
      )}
      
      <div className="crypto-grid">
        {coins.map((coin, index) => (
          <div 
            key={coin.id} 
            className="crypto-card clickable" 
            style={{animationDelay: `${index * 0.05}s`}}
            onClick={() => navigate(`/coin/${coin.id}`)}
            id={`coin-card-${coin.id}`}
          >
            <div className="card-top-row">
              <div className="coin-info">
                <img src={coin.image} alt={coin.name} className="coin-image" />
                <div>
                  <h2 className="coin-name">{coin.name}</h2>
                  <span className="coin-symbol">{coin.symbol.toUpperCase()}</span>
                </div>
              </div>
              <div className="coin-price-container">
                <div className="coin-price">
                  {formatPrice(coin.current_price)}
                </div>
                <div className={`price-change ${coin.price_change_percentage_24h >= 0 ? 'positive' : 'negative'}`}>
                  {coin.price_change_percentage_24h >= 0 ? '▲' : '▼'} {Math.abs(coin.price_change_percentage_24h)?.toFixed(2)}%
                </div>
              </div>
            </div>

            {/* Mini sparkline preview */}
            {coin.sparkline_in_7d && coin.sparkline_in_7d.price && (
              <div className="card-sparkline">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={coin.sparkline_in_7d.price.map((p) => ({ v: p }))}>
                    <defs>
                      <linearGradient id={`gradient-${coin.id}`} x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor={coin.price_change_percentage_24h >= 0 ? '#00ffcc' : '#ff4444'} stopOpacity={0.4} />
                        <stop offset="100%" stopColor={coin.price_change_percentage_24h >= 0 ? '#00ffcc' : '#ff4444'} stopOpacity={1} />
                      </linearGradient>
                    </defs>
                    <YAxis domain={['dataMin', 'dataMax']} hide />
                    <Line
                      type="monotone"
                      dataKey="v"
                      stroke={`url(#gradient-${coin.id})`}
                      strokeWidth={1.5}
                      dot={false}
                      isAnimationActive={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            )}

            <span className="view-chart-hint">View Chart →</span>
          </div>
        ))}
      </div>
    </div>
  );
}
