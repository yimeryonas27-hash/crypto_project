# Starter Code Examples - Copy & Use

## 1. Basic App Structure (App.jsx)

```javascript
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Trading from './pages/Trading';
import Wallet from './pages/Wallet';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trading" element={<Trading />} />
          <Route path="/wallet" element={<Wallet />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
```

---

## 2. Header Component (components/Header.jsx)

```javascript
import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <h1>CryptoExchange</h1>
      </div>
      
      <nav className="nav-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/trading">Trading</Link>
        <Link to="/wallet">Wallet</Link>
      </nav>
      
      <div className="user-section">
        <span className="balance">$10,250.00</span>
        <button className="logout-btn">Logout</button>
      </div>
    </header>
  );
}

export default Header;
```

**Header.css:**
```css
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #1a1a1a;
  color: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.logo h1 {
  font-size: 1.5rem;
  color: #2196f3;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #2196f3;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.balance {
  font-weight: bold;
  color: #00c853;
}

.logout-btn {
  padding: 0.5rem 1rem;
  background-color: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
```

---

## 3. Login Page (pages/Login.jsx)

```javascript
import React, { useState } from 'react';
import './Login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    // Here you would call your API
    console.log('Login attempt:', { email, password });
    
    // Redirect to dashboard after successful login
    // window.location.href = '/dashboard';
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p>Login to your account</p>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>
          
          <button type="submit" className="login-btn">
            Login
          </button>
        </form>
        
        <div className="login-footer">
          <a href="/forgot-password">Forgot Password?</a>
          <a href="/register">Create Account</a>
        </div>
      </div>
    </div>
  );
}

export default Login;
```

**Login.css:**
```css
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

.login-box h2 {
  margin-bottom: 0.5rem;
  color: #333;
}

.login-box p {
  color: #666;
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.login-btn {
  width: 100%;
  padding: 0.75rem;
  background-color: #2196f3;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-btn:hover {
  background-color: #1976d2;
}

.error-message {
  background-color: #ffebee;
  color: #c62828;
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
}

.login-footer {
  display: flex;
  justify-content: space-between;
  margin-top: 1.5rem;
}

.login-footer a {
  color: #2196f3;
  text-decoration: none;
  font-size: 0.9rem;
}
```

---

## 4. Dashboard Page (pages/Dashboard.jsx)

```javascript
import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [balance, setBalance] = useState(10250.00);
  const [cryptoBalances, setCryptoBalances] = useState([
    { name: 'Bitcoin', symbol: 'BTC', amount: 0.5234, value: 20936, change: 2.5 },
    { name: 'Ethereum', symbol: 'ETH', amount: 3.2145, value: 6428, change: -1.2 },
    { name: 'Cardano', symbol: 'ADA', amount: 1500, value: 750, change: 5.8 },
  ]);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back!</p>
      </div>
      
      <div className="balance-card">
        <h3>Total Balance</h3>
        <h1>${balance.toFixed(2)}</h1>
        <p className="change-positive">+$250.00 (2.5%) today</p>
      </div>
      
      <div className="crypto-list">
        <h2>Your Portfolio</h2>
        {cryptoBalances.map((crypto) => (
          <div key={crypto.symbol} className="crypto-item">
            <div className="crypto-info">
              <h3>{crypto.name}</h3>
              <p>{crypto.amount} {crypto.symbol}</p>
            </div>
            <div className="crypto-value">
              <h3>${crypto.value.toFixed(2)}</h3>
              <p className={crypto.change >= 0 ? 'change-positive' : 'change-negative'}>
                {crypto.change >= 0 ? '+' : ''}{crypto.change}%
              </p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="quick-actions">
        <button className="action-btn buy">Buy Crypto</button>
        <button className="action-btn sell">Sell Crypto</button>
        <button className="action-btn">Deposit</button>
        <button className="action-btn">Withdraw</button>
      </div>
    </div>
  );
}

export default Dashboard;
```

**Dashboard.css:**
```css
.dashboard {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.dashboard-header h1 {
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.balance-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 2rem;
  border-radius: 12px;
  margin: 2rem 0;
}

.balance-card h1 {
  font-size: 3rem;
  margin: 1rem 0;
}

.change-positive {
  color: #00c853;
}

.change-negative {
  color: #ff1744;
}

.crypto-list {
  margin: 2rem 0;
}

.crypto-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  background: white;
  border-radius: 8px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.crypto-info h3 {
  margin-bottom: 0.5rem;
}

.crypto-value {
  text-align: right;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-top: 2rem;
}

.action-btn {
  padding: 1rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.action-btn:hover {
  transform: translateY(-2px);
}

.action-btn.buy {
  background-color: #00c853;
  color: white;
}

.action-btn.sell {
  background-color: #ff1744;
  color: white;
}
```

---

## 5. Trading Page (pages/Trading.jsx)

```javascript
import React, { useState } from 'react';
import './Trading.css';

function Trading() {
  const [orderType, setOrderType] = useState('buy');
  const [amount, setAmount] = useState('');
  const [price, setPrice] = useState('40000');
  const currentPrice = 40000;

  const handleTrade = () => {
    const total = amount * price;
    console.log(`${orderType} ${amount} BTC at $${price} = $${total}`);
    alert(`Order placed: ${orderType} ${amount} BTC`);
  };

  return (
    <div className="trading-page">
      <div className="trading-header">
        <h2>BTC/USD</h2>
        <div className="current-price">
          <h1>${currentPrice.toLocaleString()}</h1>
          <span className="price-change">+2.5%</span>
        </div>
      </div>
      
      <div className="trading-layout">
        {/* Chart Section */}
        <div className="chart-section">
          <div className="chart-placeholder">
            <p>📈 Chart will go here</p>
            <p>Use libraries like Recharts or TradingView</p>
          </div>
        </div>
        
        {/* Order Book */}
        <div className="orderbook-section">
          <h3>Order Book</h3>
          <div className="orderbook">
            <div className="sell-orders">
              <div className="order-row">
                <span>$40,100</span>
                <span>0.5 BTC</span>
              </div>
              <div className="order-row">
                <span>$40,095</span>
                <span>1.2 BTC</span>
              </div>
            </div>
            <div className="current-price-line">
              ${currentPrice.toLocaleString()}
            </div>
            <div className="buy-orders">
              <div className="order-row">
                <span>$39,995</span>
                <span>0.8 BTC</span>
              </div>
              <div className="order-row">
                <span>$39,990</span>
                <span>2.1 BTC</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Trade Form */}
        <div className="trade-form-section">
          <div className="trade-tabs">
            <button 
              className={orderType === 'buy' ? 'active buy' : ''}
              onClick={() => setOrderType('buy')}
            >
              Buy
            </button>
            <button 
              className={orderType === 'sell' ? 'active sell' : ''}
              onClick={() => setOrderType('sell')}
            >
              Sell
            </button>
          </div>
          
          <div className="trade-form">
            <div className="form-group">
              <label>Price (USD)</label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="40000"
              />
            </div>
            
            <div className="form-group">
              <label>Amount (BTC)</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.0"
              />
            </div>
            
            <div className="total">
              <span>Total:</span>
              <span>${(amount * price || 0).toFixed(2)}</span>
            </div>
            
            <button 
              className={`trade-btn ${orderType}`}
              onClick={handleTrade}
            >
              {orderType === 'buy' ? 'Buy BTC' : 'Sell BTC'}
            </button>
            
            <div className="balance-info">
              Available: {orderType === 'buy' ? '$10,250.00' : '0.5234 BTC'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Trading;
```

**Trading.css:**
```css
.trading-page {
  padding: 2rem;
  background-color: #0f0f0f;
  min-height: 100vh;
  color: white;
}

.trading-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.current-price h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.price-change {
  color: #00c853;
  font-size: 1.2rem;
}

.trading-layout {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 1rem;
}

.chart-section {
  background-color: #1a1a1a;
  padding: 1.5rem;
  border-radius: 8px;
}

.chart-placeholder {
  height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 2px dashed #333;
  border-radius: 8px;
}

.orderbook-section {
  background-color: #1a1a1a;
  padding: 1.5rem;
  border-radius: 8px;
}

.orderbook {
  margin-top: 1rem;
}

.order-row {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem;
  font-family: monospace;
}

.sell-orders .order-row {
  color: #ff1744;
}

.buy-orders .order-row {
  color: #00c853;
}

.current-price-line {
  text-align: center;
  padding: 1rem;
  background-color: #2196f3;
  margin: 1rem 0;
  font-weight: bold;
}

.trade-form-section {
  background-color: #1a1a1a;
  padding: 1.5rem;
  border-radius: 8px;
}

.trade-tabs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.trade-tabs button {
  padding: 0.75rem;
  border: none;
  background-color: #2a2a2a;
  color: white;
  cursor: pointer;
  border-radius: 4px;
  font-weight: 600;
}

.trade-tabs button.active.buy {
  background-color: #00c853;
}

.trade-tabs button.active.sell {
  background-color: #ff1744;
}

.trade-form .form-group {
  margin-bottom: 1rem;
}

.trade-form label {
  display: block;
  margin-bottom: 0.5rem;
  color: #999;
}

.trade-form input {
  width: 100%;
  padding: 0.75rem;
  background-color: #2a2a2a;
  border: 1px solid #333;
  color: white;
  border-radius: 4px;
  font-size: 1rem;
}

.total {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  background-color: #2a2a2a;
  border-radius: 4px;
  margin-bottom: 1rem;
  font-weight: bold;
}

.trade-btn {
  width: 100%;
  padding: 1rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 1rem;
}

.trade-btn.buy {
  background-color: #00c853;
  color: white;
}

.trade-btn.sell {
  background-color: #ff1744;
  color: white;
}

.balance-info {
  text-align: center;
  color: #999;
  font-size: 0.9rem;
}

/* Responsive */
@media (max-width: 1024px) {
  .trading-layout {
    grid-template-columns: 1fr;
  }
}
```

---

## 6. Wallet Page (pages/Wallet.jsx)

```javascript
import React, { useState } from 'react';
import './Wallet.css';

function Wallet() {
  const [wallets] = useState([
    { symbol: 'BTC', name: 'Bitcoin', balance: 0.5234, value: 20936 },
    { symbol: 'ETH', name: 'Ethereum', balance: 3.2145, value: 6428 },
    { symbol: 'ADA', name: 'Cardano', balance: 1500, value: 750 },
  ]);

  const [showDeposit, setShowDeposit] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState(null);

  const handleDeposit = (crypto) => {
    setSelectedCrypto(crypto);
    setShowDeposit(true);
  };

  return (
    <div className="wallet-page">
      <h1>My Wallet</h1>
      
      <div className="wallet-list">
        {wallets.map((wallet) => (
          <div key={wallet.symbol} className="wallet-card">
            <div className="wallet-header">
              <div>
                <h2>{wallet.name}</h2>
                <p className="symbol">{wallet.symbol}</p>
              </div>
              <div className="wallet-balance">
                <h3>{wallet.balance} {wallet.symbol}</h3>
                <p>${wallet.value.toFixed(2)}</p>
              </div>
            </div>
            
            <div className="wallet-actions">
              <button onClick={() => handleDeposit(wallet)}>Deposit</button>
              <button>Withdraw</button>
              <button>Send</button>
            </div>
          </div>
        ))}
      </div>
      
      {showDeposit && (
        <div className="modal">
          <div className="modal-content">
            <h2>Deposit {selectedCrypto?.name}</h2>
            <p>Send {selectedCrypto?.symbol} to this address:</p>
            <div className="deposit-address">
              1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
            </div>
            <button onClick={() => setShowDeposit(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Wallet;
```

---

## 7. API Service (services/api.js)

```javascript
import axios from 'axios';

const API_BASE_URL = 'https://your-api.com/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API functions
export const apiService = {
  // Authentication
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  
  register: (email, password, name) => 
    api.post('/auth/register', { email, password, name }),
  
  logout: () => 
    api.post('/auth/logout'),
  
  // Market Data
  getPrices: () => 
    api.get('/market/prices'),
  
  getChartData: (symbol, interval) => 
    api.get(`/market/chart/${symbol}?interval=${interval}`),
  
  getOrderBook: (symbol) => 
    api.get(`/market/orderbook/${symbol}`),
  
  // Trading
  placeBuyOrder: (symbol, amount, price) => 
    api.post('/trade/buy', { symbol, amount, price }),
  
  placeSellOrder: (symbol, amount, price) => 
    api.post('/trade/sell', { symbol, amount, price }),
  
  getOrders: () => 
    api.get('/trade/orders'),
  
  cancelOrder: (orderId) => 
    api.delete(`/trade/order/${orderId}`),
  
  // Wallet
  getBalance: () => 
    api.get('/wallet/balance'),
  
  getDepositAddress: (symbol) => 
    api.get(`/wallet/deposit/${symbol}`),
  
  withdraw: (symbol, address, amount) => 
    api.post('/wallet/withdraw', { symbol, address, amount }),
  
  getTransactions: () => 
    api.get('/wallet/transactions'),
};

export default apiService;
```

---

## 8. Global Styles (index.css)

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  background-color: #0f0f0f;
  color: #ffffff;
}

.app {
  min-height: 100vh;
}

/* Utility Classes */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background-color: #2196f3;
  color: white;
}

.btn-success {
  background-color: #00c853;
  color: white;
}

.btn-danger {
  background-color: #ff1744;
  color: white;
}

.card {
  background-color: #1a1a1a;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

/* Responsive */
@media (max-width: 768px) {
  .container {
    padding: 0 0.5rem;
  }
}
```

---

## Quick Setup Instructions

1. **Create React App:**
```bash
npx create-react-app crypto-exchange
cd crypto-exchange
```

2. **Install Dependencies:**
```bash
npm install react-router-dom axios
```

3. **Copy the code above into respective files**

4. **Start the app:**
```bash
npm start
```

5. **View in browser:**
Open http://localhost:3000

---

## What to Do Next

1. Copy each component code into your project
2. Test each page individually
3. Connect to a real API (or use mock data)
4. Add more features gradually
5. Improve styling to match your design

These examples give you a working foundation to build upon!
