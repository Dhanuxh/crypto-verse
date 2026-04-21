export default function FAQ() {
  return (
    <div className="page-container fade-in">
      <h1 className="page-title">Frequently Asked Questions</h1>
      <div className="faq-item">
        <h3>How often do prices update?</h3>
        <p>Prices refresh automatically every 60 seconds ensuring you always have the latest data.</p>
      </div>
      <div className="faq-item">
        <h3>Why only 10 cryptocurrencies?</h3>
        <p>We believe in keeping things simple and focusing on the market leaders without overwhelming our users with excess noise.</p>
      </div>
      <div className="faq-item">
        <h3>Where do you get your data?</h3>
        <p>Our data is powered by the fast and reliable CoinGecko API.</p>
      </div>
    </div>
  );
}
