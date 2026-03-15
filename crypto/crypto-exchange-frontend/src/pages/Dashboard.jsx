import React from 'react';
import ChartHero from '../components/dashboard/ChartHero';
import StatsRow from '../components/dashboard/StatsRow';
import PortfolioSection from '../components/dashboard/PortfolioSection';
import MarketTable from '../components/dashboard/MarketTable';
import PortfolioPerformance from '../components/dashboard/PortfolioPerformance';
import Watchlist from '../components/dashboard/Watchlist';
import RecentActivity from '../components/dashboard/RecentActivity';
import '../styles/components/dashboard-new.css';

const Dashboard = () => {
  return (
    <main className="main-content dashboard-container">
      {/* New Features Row */}
      <div className="dashboard-top-row">
        <PortfolioPerformance />
        <Watchlist />
      </div>

      {/* Existing Chart Hero */}
      <ChartHero />
      
      {/* Existing Stats Row */}
      <StatsRow />
      
      {/* Two Column Layout */}
      <div className="dashboard-bottom-row">
        <div className="dashboard-left-column">
          <PortfolioSection />
          <div className="market-table-wrapper">
            <MarketTable />
          </div>
        </div>
        <RecentActivity />
      </div>
    </main>
  );
};

export default Dashboard;
