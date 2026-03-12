import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Topbar from './components/layout/Topbar';
import Sidebar from './components/layout/Sidebar';
import RightPanel from './components/layout/RightPanel';
import Dashboard from './pages/Dashboard';
import Markets from './pages/Markets';
import Trade from './pages/Trade';
import History from './pages/History';
import Assets from './pages/Assets';
import Analytics from './pages/Analytics';
import Reports from './pages/Reports';
import Staking from './pages/Staking';
import NFTs from './pages/NFTs';
import Deposit from './pages/Deposit';
import './App.css';

function App() {
  return (
    <Router>
      <div className="layout">
        <Topbar />
        <Sidebar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/markets" element={<Markets />} />
          <Route path="/trade" element={<Trade />} />
          <Route path="/history" element={<History />} />
          <Route path="/assets" element={<Assets />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/staking" element={<Staking />} />
          <Route path="/nfts" element={<NFTs />} />
          <Route path="/deposit" element={<Deposit />} />
        </Routes>
        <RightPanel />
      </div>
    </Router>
  );
}

export default App;
