import React, { useState } from 'react';
import { formatPrice, formatAmount } from '../utils/formatters';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('portfolio');

  // Mock analytics data
  const portfolioStats = {
    totalValue: 370945.60,
    totalProfit: 45234.80,
    profitPercent: 13.89,
    bestPerformer: { asset: 'SOL', gain: 156.7 },
    worstPerformer: { asset: 'XRP', loss: -12.3 },
    totalTrades: 247,
    winRate: 68.4,
  };

  const performanceData = [
    { date: '2024-03-02', value: 325710, profit: 0 },
    { date: '2024-03-03', value: 332450, profit: 6740 },
    { date: '2024-03-04', value: 328900, profit: 3190 },
    { date: '2024-03-05', value: 345600, profit: 19890 },
    { date: '2024-03-06', value: 352300, profit: 26590 },
    { date: '2024-03-07', value: 361200, profit: 35490 },
    { date: '2024-03-08', value: 368450, profit: 42740 },
    { date: '2024-03-09', value: 370945, profit: 45235 },
  ];

  const assetPerformance = [
    { asset: 'BTC', allocation: 47.2, value: 175234.56, profit: 18234.50, profitPercent: 11.6, trades: 45 },
    { asset: 'ETH', allocation: 17.2, value: 63719.64, profit: 8456.30, profitPercent: 15.3, trades: 62 },
    { asset: 'USDT', allocation: 13.7, value: 50678.90, profit: 0, profitPercent: 0, trades: 0 },
    { asset: 'SOL', allocation: 11.6, value: 43212.50, profit: 29456.80, profitPercent: 213.8, trades: 38 },
    { asset: 'BNB', allocation: 5.6, value: 20615.00, profit: 3245.60, profitPercent: 18.7, trades: 28 },
    { asset: 'Others', allocation: 4.7, value: 17485.00, profit: -1923.40, profitPercent: -9.9, trades: 74 },
  ];

  const tradingMetrics = [
    { label: 'Total Trades', value: '247', change: '+12', icon: 'activity' },
    { label: 'Win Rate', value: '68.4%', change: '+2.3%', icon: 'target' },
    { label: 'Avg Trade Size', value: '$1,502', change: '-$45', icon: 'dollar' },
    { label: 'Best Trade', value: '+$8,234', change: 'SOL', icon: 'trending-up' },
  ];

  const recentActivity = [
    { date: '2024-03-09 14:32', action: 'Buy', asset: 'BTC', amount: 0.5234, value: 35512.34, profit: null },
    { date: '2024-03-09 12:18', action: 'Sell', asset: 'ETH', amount: 2.1500, value: 7613.58, profit: 1234.50 },
    { date: '2024-03-09 10:45', action: 'Buy', asset: 'SOL', amount: 10.5000, value: 1814.93, profit: null },
    { date: '2024-03-08 16:22', action: 'Sell', asset: 'AVAX', amount: 50.0000, value: 1921.00, profit: 456.80 },
    { date: '2024-03-08 14:55', action: 'Buy', asset: 'BNB', amount: 5.0000, value: 2061.50, profit: null },
  ];

  return (
    <main className="main-content">
      <div className="analytics-header">
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Track your portfolio performance and insights</p>
        </div>
        <div className="time-range-selector">
          {['24h', '7d', '30d', '90d', '1y', 'All'].map(range => (
            <button
              key={range}
              className={`time-btn ${timeRange === range ? 'active' : ''}`}
              onClick={() => setTimeRange(range)}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card primary">
          <div className="metric-label">Total Portfolio Value</div>
          <div className="metric-value">{formatPrice(portfolioStats.totalValue)}</div>
          <div className="metric-change positive">
            +{formatPrice(portfolioStats.totalProfit)} ({portfolioStats.profitPercent}%)
          </div>
        </div>
        {tradingMetrics.map(metric => (
          <div key={metric.label} className="metric-card">
            <div className="metric-icon">
              <MetricIcon type={metric.icon} />
            </div>
            <div className="metric-info">
              <div className="metric-label">{metric.label}</div>
              <div className="metric-value">{metric.value}</div>
              <div className={`metric-change ${metric.change.startsWith('+') ? 'positive' : metric.change.startsWith('-') ? 'negative' : ''}`}>
                {metric.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Chart */}
      <div className="analytics-section">
        <div className="section-header">
          <h2 className="section-title">Portfolio Performance</h2>
          <div className="chart-legend">
            <div className="legend-item">
              <span className="legend-dot portfolio"></span>
              <span>Portfolio Value</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot profit"></span>
              <span>Total Profit</span>
            </div>
          </div>
        </div>
        <div className="chart-container">
          <div className="performance-chart">
            {performanceData.map((data, index) => {
              const maxValue = Math.max(...performanceData.map(d => d.value));
              const height = (data.value / maxValue) * 100;
              const profitHeight = (data.profit / maxValue) * 100;
              
              return (
                <div key={data.date} className="chart-bar-group">
                  <div className="chart-bars">
                    <div 
                      className="chart-bar portfolio-bar"
                      style={{ height: `${height}%` }}
                      title={`${data.date}: ${formatPrice(data.value)}`}
                    ></div>
                    <div 
                      className="chart-bar profit-bar"
                      style={{ height: `${profitHeight}%` }}
                      title={`Profit: ${formatPrice(data.profit)}`}
                    ></div>
                  </div>
                  <div className="chart-label">{data.date.slice(5)}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Asset Performance Table */}
      <div className="analytics-section">
        <div className="section-header">
          <h2 className="section-title">Asset Performance</h2>
        </div>
        <div className="asset-performance-table">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Asset</th>
                <th>Allocation</th>
                <th>Value</th>
                <th>Profit/Loss</th>
                <th>Return %</th>
                <th>Trades</th>
              </tr>
            </thead>
            <tbody>
              {assetPerformance.map(asset => (
                <tr key={asset.asset}>
                  <td>
                    <div className="asset-cell">
                      <span className="asset-name">{asset.asset}</span>
                    </div>
                  </td>
                  <td>
                    <div className="allocation-bar-container">
                      <div 
                        className="allocation-bar"
                        style={{ width: `${asset.allocation}%` }}
                      ></div>
                      <span className="allocation-text">{asset.allocation}%</span>
                    </div>
                  </td>
                  <td className="value-cell">{formatPrice(asset.value)}</td>
                  <td className={asset.profit >= 0 ? 'positive' : 'negative'}>
                    {asset.profit >= 0 ? '+' : ''}{formatPrice(asset.profit)}
                  </td>
                  <td className={asset.profitPercent >= 0 ? 'positive' : 'negative'}>
                    {asset.profitPercent >= 0 ? '+' : ''}{asset.profitPercent}%
                  </td>
                  <td className="trades-cell">{asset.trades}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="analytics-section">
        <div className="section-header">
          <h2 className="section-title">Recent Activity</h2>
        </div>
        <div className="activity-list">
          {recentActivity.map((activity, index) => (
            <div key={index} className="activity-item">
              <div className="activity-icon">
                <div className={`action-badge ${activity.action.toLowerCase()}`}>
                  {activity.action === 'Buy' ? '↑' : '↓'}
                </div>
              </div>
              <div className="activity-details">
                <div className="activity-main">
                  <span className="activity-action">{activity.action}</span>
                  <span className="activity-asset">{activity.asset}</span>
                  <span className="activity-amount">{formatAmount(activity.amount)}</span>
                </div>
                <div className="activity-meta">
                  <span className="activity-date">{activity.date}</span>
                  <span className="activity-value">{formatPrice(activity.value)}</span>
                  {activity.profit && (
                    <span className={`activity-profit ${activity.profit >= 0 ? 'positive' : 'negative'}`}>
                      {activity.profit >= 0 ? '+' : ''}{formatPrice(activity.profit)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
};

const MetricIcon = ({ type }) => {
  const icons = {
    activity: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>,
    target: <><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>,
    dollar: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>,
    'trending-up': <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {icons[type]}
    </svg>
  );
};

export default Analytics;
