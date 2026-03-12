import { useState, useEffect, useRef } from "react";
import "../styles/components/intro.css";

function Intro() {
  const [scrolled, setScrolled] = useState(false);
  const [cryptoData, setCryptoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('trending');
  const scrollContainerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch real crypto data from CoinGecko API
  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        const response = await fetch(
          'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,cardano,ripple,polkadot,dogecoin,shiba-inu,avalanche-2,chainlink,polygon,litecoin,uniswap,cosmos,ethereum-classic,stellar,monero,tron,bitcoin-cash,algorand&order=market_cap_desc&sparkline=true&price_change_percentage=24h'
        );
        const data = await response.json();
        
        const formattedData = data.map(coin => ({
          id: coin.id,
          name: coin.name,
          symbol: coin.symbol.toUpperCase(),
          icon: coin.image,
          price: coin.current_price < 1 
            ? coin.current_price.toFixed(8) 
            : coin.current_price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
          change: coin.price_change_percentage_24h?.toFixed(2) || "0.00",
          positive: coin.price_change_percentage_24h >= 0,
          sparkline: coin.sparkline_in_7d?.price || [],
        }));
        
        setCryptoData(formattedData);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching crypto data:', error);
        // Fallback data
        setCryptoData([
          { id: 'bitcoin', name: 'Bitcoin', symbol: "BTC", price: "67,234.50", change: "+2.45", positive: true, sparkline: [] },
          { id: 'ethereum', name: 'Ethereum', symbol: "ETH", price: "3,456.78", change: "+1.23", positive: true, sparkline: [] },
          { id: 'solana', name: 'Solana', symbol: "SOL", price: "145.67", change: "-0.89", positive: false, sparkline: [] },
        ]);
        setLoading(false);
      }
    };

    fetchCryptoData();
    // Refresh data every 60 seconds
    const interval = setInterval(fetchCryptoData, 60000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: "🔒",
      title: "Secure Trading",
      description: "Multi-layer encryption and cold wallet storage protect your assets 24/7"
    },
    {
      icon: "⚡",
      title: "Fast Execution",
      description: "Lightning-fast order execution with minimal latency for optimal trading"
    },
    {
      icon: "🌍",
      title: "Global Markets",
      description: "Access crypto and forex markets all in one professional platform"
    },
    {
      icon: "📊",
      title: "User-Friendly Interface",
      description: "Modern, intuitive design built for both beginners and professionals"
    }
  ];

  const steps = [
    { number: "01", title: "Create an Account", description: "Sign up in seconds with email verification" },
    { number: "02", title: "Deposit Funds", description: "Add funds securely via multiple payment methods" },
    { number: "03", title: "Start Trading", description: "Execute trades instantly on crypto and forex markets" }
  ];

  const cryptoAssets = ["BTC", "ETH", "SOL", "XRP", "USDT", "BNB", "ADA", "DOGE"];
  const forexPairs = ["EUR/USD", "GBP/USD", "USD/JPY", "AUD/USD"];

  return (
    <div className="intro-page">
      {/* Header / Navbar */}
      <header className={`intro-header ${scrolled ? "scrolled" : ""}`}>
        <div className="header-container">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">NEXUS</span>
          </div>
          <nav className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="header-actions">
            <button className="btn-secondary" onClick={() => window.location.href = '/login'}>Login</button>
            <button className="btn-primary" onClick={() => window.location.href = '/signup'}>Get Started</button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-background">
          <div className="floating-icon crypto-btc">₿</div>
          <div className="floating-icon crypto-eth">Ξ</div>
          <div className="floating-icon crypto-chart">📈</div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-headline">
              Trade Crypto & Forex<br />
              <span className="gradient-text">Easily and Securely</span>
            </h1>
            <p className="hero-subheadline">
              Buy, sell, and trade cryptocurrencies and forex pairs on a professional and secure platform.
            </p>
            <div className="hero-buttons">
              <button className="btn-hero-primary" onClick={() => window.location.href = '/signup'}>Get Started</button>
              <button className="btn-hero-secondary" onClick={() => window.location.href = '#features'}>Explore Features</button>
            </div>
          </div>
          <div className="hero-visual">
            <div className="dashboard-mockup">
              <div className="mockup-header">
                <span className="mockup-dot"></span>
                <span className="mockup-dot"></span>
                <span className="mockup-dot"></span>
              </div>
              <div className="mockup-content">
                <div className="mockup-chart"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      {/* Market Snapshot */}
      <section className="market-snapshot">
        <div className="container-full">
          <div className="market-header">
            <h2 className="section-title">Live Market Prices</h2>
            <div className="market-tabs">
              <button 
                className={`market-tab ${activeTab === 'trending' ? 'active' : ''}`}
                onClick={() => setActiveTab('trending')}
              >
                <span className="tab-icon">🔥</span> Trending
              </button>
              <button 
                className={`market-tab ${activeTab === 'movers' ? 'active' : ''}`}
                onClick={() => setActiveTab('movers')}
              >
                <span className="tab-icon">📈</span> Top Movers
              </button>
            </div>
            <div className="scroll-controls">
              <button 
                className="scroll-btn"
                onClick={() => {
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
                  }
                }}
              >
                ←
              </button>
              <button 
                className="scroll-btn"
                onClick={() => {
                  if (scrollContainerRef.current) {
                    scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
                  }
                }}
              >
                →
              </button>
            </div>
          </div>
          {loading ? (
            <div className="loading-spinner">Loading market data...</div>
          ) : (
            <div className="market-scroll-container" ref={scrollContainerRef}>
              <div className="market-grid-horizontal">
                {cryptoData.map((asset) => (
                  <div key={asset.id} className="market-card-horizontal">
                    <div className="market-card-header">
                      {asset.icon ? (
                        <img src={asset.icon} alt={asset.name} className="crypto-icon" />
                      ) : (
                        <div className="crypto-icon-placeholder">{asset.symbol[0]}</div>
                      )}
                      <div className="market-info">
                        <div className="market-name">{asset.name}</div>
                        <div className="market-symbol">{asset.symbol}</div>
                      </div>
                    </div>
                    {asset.sparkline && asset.sparkline.length > 0 && (
                      <div className="sparkline-container">
                        <Sparkline data={asset.sparkline} positive={asset.positive} />
                      </div>
                    )}
                    <div className="market-price-row">
                      <div>
                        <div className="market-price">${asset.price}</div>
                        <div className="usd-label">USD</div>
                      </div>
                      <div className={`market-change ${asset.positive ? "positive" : "negative"}`}>
                        {asset.positive ? "+" : ""}{asset.change}% <span className="time-label">24H</span>
                      </div>
                    </div>
                    <button className="buy-btn">Buy</button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <h2 className="section-title">Why Choose NEXUS?</h2>
          <p className="section-subtitle">Professional trading platform built for your success</p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Start trading in 3 simple steps</p>
          <div className="steps-grid">
            {steps.map((step, index) => (
              <div key={index} className="step-card">
                <div className="step-number">{step.number}</div>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Interface Preview */}
      <section className="trading-preview">
        <div className="container">
          <h2 className="section-title">Professional Trading Interface</h2>
          <p className="section-subtitle">Advanced tools for serious traders</p>
          <div className="preview-mockup">
            <div className="preview-screen">
              <div className="preview-chart-area">
                <div className="preview-chart-lines"></div>
              </div>
              <div className="preview-panel">
                <div className="preview-panel-item"></div>
                <div className="preview-panel-item"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Assets */}
      <section className="supported-assets" id="about">
        <div className="container">
          <h2 className="section-title">Supported Assets</h2>
          <div className="assets-category">
            <h3 className="assets-subtitle">Cryptocurrencies</h3>
            <div className="assets-list">
              {cryptoAssets.map((asset, index) => (
                <div key={index} className="asset-badge crypto">{asset}</div>
              ))}
            </div>
          </div>
          <div className="assets-category">
            <h3 className="assets-subtitle">Forex Pairs</h3>
            <div className="assets-list">
              {forexPairs.map((pair, index) => (
                <div key={index} className="asset-badge forex">{pair}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="security-section">
        <div className="container">
          <h2 className="section-title">Bank-Level Security</h2>
          <p className="security-description">
            Your funds are protected with multi-layer encryption, cold wallet storage, and real-time monitoring.
          </p>
          <div className="security-features">
            <div className="security-item">
              <span className="security-icon">🔐</span>
              <span>256-bit Encryption</span>
            </div>
            <div className="security-item">
              <span className="security-icon">❄️</span>
              <span>Cold Wallet Storage</span>
            </div>
            <div className="security-item">
              <span className="security-icon">👁️</span>
              <span>24/7 Monitoring</span>
            </div>
            <div className="security-item">
              <span className="security-icon">✅</span>
              <span>2FA Authentication</span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section" id="contact">
        <div className="container">
          <h2 className="cta-headline">Start Trading Today</h2>
          <p className="cta-subheadline">Join thousands of traders worldwide</p>
          <div className="cta-buttons">
            <button className="btn-cta-primary" onClick={() => window.location.href = '/signup'}>Get Started</button>
            <button className="btn-cta-secondary" onClick={() => window.location.href = '#features'}>Explore Features</button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="intro-footer">
        <div className="footer-container">
          <div className="footer-section">
            <div className="footer-logo">
              <span className="logo-icon">⚡</span>
              <span className="logo-text">NEXUS</span>
            </div>
            <p className="footer-tagline">Professional Crypto & Forex Trading</p>
          </div>
          <div className="footer-section">
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#features">Features</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <a href="#twitter">Twitter</a>
              <a href="#telegram">Telegram</a>
              <a href="#linkedin">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 NEXUS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

// Sparkline Chart Component
const Sparkline = ({ data, positive }) => {
  if (!data || data.length === 0) return null;

  const width = 300;
  const height = 80;
  const padding = 5;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((value, index) => {
    const x = (index / (data.length - 1)) * (width - padding * 2) + padding;
    const y = height - padding - ((value - min) / range) * (height - padding * 2);
    return `${x},${y}`;
  }).join(' ');

  const pathD = `M ${points}`;

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={`gradient-${positive ? 'positive' : 'negative'}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={positive ? "#10b981" : "#ef4444"} stopOpacity="0.3" />
          <stop offset="100%" stopColor={positive ? "#10b981" : "#ef4444"} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d={`${pathD} L ${width - padding},${height} L ${padding},${height} Z`}
        fill={`url(#gradient-${positive ? 'positive' : 'negative'})`}
      />
      <polyline
        points={points}
        fill="none"
        stroke={positive ? "#10b981" : "#ef4444"}
        strokeWidth="2"
      />
    </svg>
  );
};

export default Intro;
