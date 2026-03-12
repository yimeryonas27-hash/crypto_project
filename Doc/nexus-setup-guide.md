# NEXUS Crypto Terminal - Setup Guide

## Quick Start

### 1. Create React App
```bash
npx create-react-app nexus-crypto-terminal
cd nexus-crypto-terminal
```

### 2. Install Dependencies
```bash
npm install react-router-dom
```

### 3. Project Structure
After setup, your project will have this structure:

```
nexus-crypto-terminal/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Topbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── RightPanel.jsx
│   │   ├── dashboard/
│   │   │   ├── ChartHero.jsx
│   │   │   ├── StatsRow.jsx
│   │   │   ├── PortfolioSection.jsx
│   │   │   └── MarketTable.jsx
│   │   ├── trading/
│   │   │   ├── OrderBook.jsx
│   │   │   ├── TradePanel.jsx
│   │   │   ├── RecentTrades.jsx
│   │   │   └── FearGreedIndex.jsx
│   │   └── common/
│   │       ├── TickerScroll.jsx
│   │       └── Sparkline.jsx
│   ├── pages/
│   │   └── Dashboard.jsx
│   ├── hooks/
│   │   ├── useLivePrice.js
│   │   └── useOrderBook.js
│   ├── utils/
│   │   ├── formatters.js
│   │   └── constants.js
│   ├── App.jsx
│   ├── App.css
│   └── index.js
└── package.json
```

### 4. Copy Files
I'll provide all the component files below. Create each file in the correct folder.

### 5. Run the App
```bash
npm start
```

Your app will open at http://localhost:3000

---

## What Each Folder Contains

### `/components/layout/`
- **Topbar.jsx** - Top navigation bar with logo, ticker, and user actions
- **Sidebar.jsx** - Left navigation menu
- **RightPanel.jsx** - Right panel with order book and trade form

### `/components/dashboard/`
- **ChartHero.jsx** - Main price chart
- **StatsRow.jsx** - Market statistics cards
- **PortfolioSection.jsx** - Portfolio donut chart
- **MarketTable.jsx** - Top assets table

### `/components/trading/`
- **OrderBook.jsx** - Buy/sell order book
- **TradePanel.jsx** - Quick trade form
- **RecentTrades.jsx** - Recent trades list
- **FearGreedIndex.jsx** - Fear & Greed indicator

### `/components/common/`
- **TickerScroll.jsx** - Scrolling price ticker
- **Sparkline.jsx** - Mini price charts

### `/pages/`
- **Dashboard.jsx** - Main dashboard page

### `/hooks/`
- **useLivePrice.js** - Real-time price updates
- **useOrderBook.js** - Order book data management

### `/utils/`
- **formatters.js** - Price and number formatting
- **constants.js** - App constants and data

---

## Next Steps

1. Create the folder structure
2. Copy each component file (provided in separate files)
3. Copy the CSS styles
4. Run `npm start`
5. Customize as needed

The components are modular and easy to modify!
