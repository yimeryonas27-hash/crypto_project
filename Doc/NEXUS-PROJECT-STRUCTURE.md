# NEXUS Crypto Terminal - React Project Structure

## Complete Folder Structure

```
nexus-crypto-terminal/
│
├── public/
│   ├── index.html
│   └── favicon.ico
│
├── src/
│   ├── assets/
│   │   ├── fonts/
│   │   └── images/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Topbar.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── RightPanel.jsx
│   │   │
│   │   ├── dashboard/
│   │   │   ├── ChartHero.jsx
│   │   │   ├── StatsRow.jsx
│   │   │   ├── PortfolioSection.jsx
│   │   │   └── MarketTable.jsx
│   │   │
│   │   ├── trading/
│   │   │   ├── OrderBook.jsx
│   │   │   ├── TradePanel.jsx
│   │   │   ├── RecentTrades.jsx
│   │   │   └── FearGreedIndex.jsx
│   │   │
│   │   └── common/
│   │       ├── TickerScroll.jsx
│   │       ├── Sparkline.jsx
│   │       └── Button.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Markets.jsx
│   │   ├── Trade.jsx
│   │   └── History.jsx
│   │
│   ├── hooks/
│   │   ├── useLivePrice.js
│   │   ├── useOrderBook.js
│   │   └── useMarketData.js
│   │
│   ├── utils/
│   │   ├── formatters.js
│   │   ├── chartHelpers.js
│   │   └── constants.js
│   │
│   ├── styles/
│   │   ├── globals.css
│   │   ├── variables.css
│   │   └── components/
│   │       ├── topbar.css
│   │       ├── sidebar.css
│   │       └── charts.css
│   │
│   ├── App.jsx
│   └── index.js
│
├── package.json
└── README.md
```

