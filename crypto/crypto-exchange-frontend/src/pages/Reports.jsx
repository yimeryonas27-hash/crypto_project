import React, { useState } from 'react';
import { formatPrice, formatAmount } from '../utils/formatters';

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportType, setReportType] = useState('all');
  const [dateRange, setDateRange] = useState('30d');

  // Mock reports data
  const reports = [
    { 
      id: 'RPT-2024-001', 
      name: 'Monthly Trading Summary', 
      type: 'Trading', 
      date: '2024-03-01', 
      status: 'Ready',
      period: 'Feb 2024',
      size: '2.4 MB',
      trades: 89,
      profit: 12456.80
    },
    { 
      id: 'RPT-2024-002', 
      name: 'Tax Report 2024 Q1', 
      type: 'Tax', 
      date: '2024-03-01', 
      status: 'Ready',
      period: 'Q1 2024',
      size: '1.8 MB',
      trades: 247,
      profit: 45234.80
    },
    { 
      id: 'RPT-2024-003', 
      name: 'Portfolio Performance', 
      type: 'Analytics', 
      date: '2024-02-28', 
      status: 'Ready',
      period: 'Feb 2024',
      size: '3.1 MB',
      trades: 89,
      profit: 12456.80
    },
    { 
      id: 'RPT-2024-004', 
      name: 'Weekly Trading Report', 
      type: 'Trading', 
      date: '2024-02-25', 
      status: 'Processing',
      period: 'Week 8',
      size: '0.9 MB',
      trades: 23,
      profit: 3421.50
    },
    { 
      id: 'RPT-2024-005', 
      name: 'Asset Allocation Report', 
      type: 'Analytics', 
      date: '2024-02-20', 
      status: 'Ready',
      period: 'Feb 2024',
      size: '1.2 MB',
      trades: 0,
      profit: 0
    },
  ];

  const reportTemplates = [
    { 
      id: 'trading-summary', 
      name: 'Trading Summary', 
      description: 'Comprehensive overview of all trades, P&L, and performance metrics',
      icon: 'chart',
      category: 'Trading'
    },
    { 
      id: 'tax-report', 
      name: 'Tax Report', 
      description: 'Detailed report for tax filing with realized gains/losses',
      icon: 'file',
      category: 'Tax'
    },
    { 
      id: 'portfolio-analysis', 
      name: 'Portfolio Analysis', 
      description: 'In-depth analysis of portfolio composition and performance',
      icon: 'pie',
      category: 'Analytics'
    },
    { 
      id: 'transaction-history', 
      name: 'Transaction History', 
      description: 'Complete record of all deposits, withdrawals, and trades',
      icon: 'list',
      category: 'Trading'
    },
  ];

  const filteredReports = reports.filter(report => {
    if (reportType === 'all') return true;
    return report.type === reportType;
  });

  const handleGenerateReport = (template) => {
    console.log('Generating report:', template);
    // In real app, this would trigger report generation
  };

  const handleDownloadReport = (report) => {
    console.log('Downloading report:', report);
    // In real app, this would download the report file
  };

  return (
    <main className="main-content">
      <div className="reports-header">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="page-subtitle">Generate and download trading reports</p>
        </div>
      </div>

      {/* Report Templates */}
      <div className="reports-section">
        <h2 className="section-title">Generate New Report</h2>
        <div className="report-templates-grid">
          {reportTemplates.map(template => (
            <div key={template.id} className="report-template-card">
              <div className="template-icon">
                <TemplateIcon type={template.icon} />
              </div>
              <div className="template-info">
                <h3 className="template-name">{template.name}</h3>
                <p className="template-description">{template.description}</p>
                <span className="template-category">{template.category}</span>
              </div>
              <button 
                className="generate-btn"
                onClick={() => handleGenerateReport(template)}
              >
                Generate
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Existing Reports */}
      <div className="reports-section">
        <div className="section-header">
          <h2 className="section-title">Your Reports</h2>
          <div className="report-filters">
            <select 
              className="filter-select"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="all">All Types</option>
              <option value="Trading">Trading</option>
              <option value="Tax">Tax</option>
              <option value="Analytics">Analytics</option>
            </select>
            <select 
              className="filter-select"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="all">All time</option>
            </select>
          </div>
        </div>

        <div className="reports-table-container">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Report ID</th>
                <th>Name</th>
                <th>Type</th>
                <th>Period</th>
                <th>Generated</th>
                <th>Trades</th>
                <th>Profit/Loss</th>
                <th>Size</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map(report => (
                <tr key={report.id}>
                  <td className="report-id">{report.id}</td>
                  <td className="report-name">{report.name}</td>
                  <td>
                    <span className={`type-badge ${report.type.toLowerCase()}`}>
                      {report.type}
                    </span>
                  </td>
                  <td className="report-period">{report.period}</td>
                  <td className="report-date">{report.date}</td>
                  <td className="report-trades">{report.trades || '-'}</td>
                  <td className={report.profit > 0 ? 'positive' : report.profit < 0 ? 'negative' : ''}>
                    {report.profit ? formatPrice(report.profit) : '-'}
                  </td>
                  <td className="report-size">{report.size}</td>
                  <td>
                    <span className={`status-badge ${report.status.toLowerCase()}`}>
                      {report.status}
                    </span>
                  </td>
                  <td>
                    <div className="report-actions">
                      {report.status === 'Ready' ? (
                        <>
                          <button 
                            className="action-icon-btn"
                            onClick={() => handleDownloadReport(report)}
                            title="Download"
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                              <polyline points="7 10 12 15 17 10"/>
                              <line x1="12" y1="15" x2="12" y2="3"/>
                            </svg>
                          </button>
                          <button 
                            className="action-icon-btn"
                            onClick={() => setSelectedReport(report)}
                            title="View"
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                              <circle cx="12" cy="12" r="3"/>
                            </svg>
                          </button>
                          <button 
                            className="action-icon-btn delete"
                            title="Delete"
                          >
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"/>
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                            </svg>
                          </button>
                        </>
                      ) : (
                        <span className="processing-text">Processing...</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Report Preview Modal */}
      {selectedReport && (
        <div className="modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="modal-content report-preview" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h2>{selectedReport.name}</h2>
                <p className="report-meta">
                  {selectedReport.id} • {selectedReport.period} • Generated {selectedReport.date}
                </p>
              </div>
              <button className="modal-close" onClick={() => setSelectedReport(null)}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </svg>
              </button>
            </div>
            <div className="modal-body">
              <div className="report-preview-content">
                <div className="preview-section">
                  <h3>Summary</h3>
                  <div className="preview-stats">
                    <div className="preview-stat">
                      <span className="stat-label">Total Trades</span>
                      <span className="stat-value">{selectedReport.trades}</span>
                    </div>
                    <div className="preview-stat">
                      <span className="stat-label">Total Profit/Loss</span>
                      <span className={`stat-value ${selectedReport.profit >= 0 ? 'positive' : 'negative'}`}>
                        {formatPrice(selectedReport.profit)}
                      </span>
                    </div>
                    <div className="preview-stat">
                      <span className="stat-label">Period</span>
                      <span className="stat-value">{selectedReport.period}</span>
                    </div>
                    <div className="preview-stat">
                      <span className="stat-label">File Size</span>
                      <span className="stat-value">{selectedReport.size}</span>
                    </div>
                  </div>
                </div>
                <div className="preview-section">
                  <h3>Report Contents</h3>
                  <ul className="report-contents-list">
                    <li>Executive Summary</li>
                    <li>Trading Activity Overview</li>
                    <li>Profit & Loss Statement</li>
                    <li>Asset Performance Analysis</li>
                    <li>Transaction Details</li>
                    <li>Tax Information (if applicable)</li>
                  </ul>
                </div>
                <div className="preview-actions">
                  <button 
                    className="download-full-btn"
                    onClick={() => handleDownloadReport(selectedReport)}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                      <polyline points="7 10 12 15 17 10"/>
                      <line x1="12" y1="15" x2="12" y2="3"/>
                    </svg>
                    Download Full Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

const TemplateIcon = ({ type }) => {
  const icons = {
    chart: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    pie: <><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></>,
    list: <><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></>,
  };

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {icons[type]}
    </svg>
  );
};

export default Reports;
