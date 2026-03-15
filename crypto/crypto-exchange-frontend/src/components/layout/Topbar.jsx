import React from 'react';
import { useNavigate } from 'react-router-dom';
import TickerScroll from '../common/TickerScroll';
import NotificationCenter from '../common/NotificationCenter';
import ThemeToggle from '../common/ThemeToggle';
import LanguageSelector from '../common/LanguageSelector';
import UserProfileButton from '../common/UserProfileButton';

const Topbar = () => {
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div className="logo">
        NEX<span>US</span>
      </div>
      
      <TickerScroll />
      
      <div className="topbar-actions">
        <NotificationCenter />
        <ThemeToggle />
        <LanguageSelector />
        <button className="btn-ghost" onClick={() => navigate('/deposit')}>Deposit</button>
        <button className="btn-primary" onClick={() => navigate('/trade')}>Trade Now</button>
        <UserProfileButton />
      </div>
    </header>
  );
};

export default Topbar;
