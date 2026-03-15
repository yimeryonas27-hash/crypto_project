import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NAV_ITEMS } from '../../utils/constants';
import { useUser } from '../../context/UserContext';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, logoutUser } = useUser();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [showHint, setShowHint] = useState(!localStorage.getItem('sidebar-hint-seen'));
  const [searchQuery, setSearchQuery] = useState('');
  const [recentPages, setRecentPages] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);


  // Recommendation 1: First-time user hint
  useEffect(() => {
    if (showHint) {
      const timer = setTimeout(() => {
        setShowHint(false);
        localStorage.setItem('sidebar-hint-seen', 'true');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showHint]);

  // Recommendation 5: Mobile detection
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Recommendation 6: Keyboard shortcut (Ctrl/Cmd + B)
  useEffect(() => {
    const handleKeyPress = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        setIsExpanded(prev => !prev);
      }
      // ESC to close
      if (e.key === 'Escape' && isExpanded) {
        setIsExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isExpanded]);

  // Recommendation 9: Track recent pages
  useEffect(() => {
    const currentPath = location.pathname;
    const allItems = [
      ...NAV_ITEMS.markets,
      ...NAV_ITEMS.portfolio,
      ...NAV_ITEMS.defi
    ];
    const currentItem = allItems.find(item => getNavPath(item.id) === currentPath);
    
    if (currentItem) {
      setRecentPages(prev => {
        const filtered = prev.filter(p => p.id !== currentItem.id);
        const updated = [currentItem, ...filtered].slice(0, 3);
        localStorage.setItem('recent-pages', JSON.stringify(updated));
        return updated;
      });
    }
  }, [location.pathname]);

  // Load recent pages from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recent-pages');
    if (saved) {
      try {
        setRecentPages(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load recent pages');
      }
    }
  }, []);

  const getNavPath = (itemId) => {
    const pathMap = {
      'dashboard': '/',
      'markets': '/markets',
      'trade': '/trade',
      'history': '/history',
      'wallet': '/wallet',
      'assets': '/assets',
      'analytics': '/analytics',
      'reports': '/reports',
      'staking': '/staking',
      'nfts': '/nfts',
      'settings': '/settings'
    };
    return pathMap[itemId] || '/';
  };

  const isActive = (itemId) => {
    const path = getNavPath(itemId);
    return location.pathname === path;
  };

  const getCurrentPageName = () => {
    const allItems = [
      ...NAV_ITEMS.markets,
      ...NAV_ITEMS.portfolio,
      ...NAV_ITEMS.defi
    ];
    const currentItem = allItems.find(item => isActive(item.id));
    return currentItem ? currentItem.label : 'Dashboard';
  };

  // Toggle sidebar open/close on logo click
  const handleLogoClick = () => {
    if (!isPinned) {
      setIsExpanded(prev => !prev);
    }
  };

  // Recommendation 8: Search filter
  const filterItems = (items) => {
    if (!searchQuery) return items;
    return items.filter(item => 
      item.label.toLowerCase().includes(searchQuery.toLowerCase())
    );
  };

  const allFilteredItems = {
    markets: filterItems(NAV_ITEMS.markets),
    portfolio: filterItems(NAV_ITEMS.portfolio),
    defi: filterItems(NAV_ITEMS.defi)
  };

  return (
    <>
      {/* Floating NEXUS Logo - Always Visible */}
      <div 
        className={`nexus-logo-trigger ${showHint ? 'pulse-hint' : ''}`}
        onClick={handleLogoClick}
        title="Open Navigation Menu (Ctrl+B)"
      >
        <div className="nexus-icon">N</div>
        <span className="nexus-text">NEXUS</span>
        {/* Recommendation 7: Current page indicator when closed */}
        {!isExpanded && !isMobile && (
          <span className="current-page-hint">{getCurrentPageName()}</span>
        )}
      </div>

      {/* Sidebar Navigation - Hidden by default */}
      <nav 
        className={`sidebar-nav ${isExpanded ? 'expanded' : 'hidden'} ${isPinned ? 'pinned' : ''}`}
      >
        {/* Logo in Sidebar with Pin Button */}
        <div className="sidebar-brand">
          <div className="brand-icon">N</div>
          <span className="brand-text">NEXUS</span>
          {/* Recommendation 4: Pin button */}
          <button 
            className={`sidebar-pin-btn ${isPinned ? 'pinned' : ''}`}
            onClick={() => setIsPinned(!isPinned)}
            title={isPinned ? 'Unpin sidebar' : 'Pin sidebar open'}
          >
            📌
          </button>
        </div>

        {/* Recommendation 8: Search functionality */}
        <div className="sidebar-search">
          <input 
            type="text" 
            placeholder="Search pages..."
            className="sidebar-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.35-4.35"/>
          </svg>
        </div>

        {/* Recommendation 9: Recent Pages Section */}
        {recentPages.length > 0 && !searchQuery && (
          <div className="nav-section">
            <div className="nav-label">RECENT</div>
            {recentPages.map(item => (
              <Link 
                key={`recent-${item.id}`}
                to={getNavPath(item.id)}
                className={`nav-item ${isActive(item.id) ? 'active' : ''}`}
              >
                <NavIcon type={item.icon} />
                <span className="nav-text">{item.label}</span>
              </Link>
            ))}
          </div>
        )}

        {/* Markets Section */}
        {allFilteredItems.markets.length > 0 && (
          <div className="nav-section">
            <div className="nav-label">MARKETS</div>
            {allFilteredItems.markets.map(item => (
              <Link 
                key={item.id} 
                to={getNavPath(item.id)}
                className={`nav-item ${isActive(item.id) ? 'active' : ''}`}
              >
                <NavIcon type={item.icon} />
                <span className="nav-text">{item.label}</span>
                {item.badge && (
                  <span className={`nav-badge ${item.badgeColor || ''}`}>
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        )}

        {/* Portfolio Section */}
        {allFilteredItems.portfolio.length > 0 && (
          <div className="nav-section">
            <div className="nav-label">PORTFOLIO</div>
            {allFilteredItems.portfolio.map(item => (
              <Link 
                key={item.id} 
                to={getNavPath(item.id)}
                className={`nav-item ${isActive(item.id) ? 'active' : ''}`}
              >
                <NavIcon type={item.icon} />
                <span className="nav-text">{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </Link>
            ))}
          </div>
        )}

        {/* DeFi Section */}
        {allFilteredItems.defi.length > 0 && (
          <div className="nav-section">
            <div className="nav-label">DEFI</div>
            {allFilteredItems.defi.map(item => (
              <Link 
                key={item.id} 
                to={getNavPath(item.id)}
                className={`nav-item ${isActive(item.id) ? 'active' : ''}`}
              >
                <NavIcon type={item.icon} />
                <span className="nav-text">{item.label}</span>
              </Link>
            ))}
          </div>
        )}

        {/* No results message */}
        {searchQuery && 
         allFilteredItems.markets.length === 0 && 
         allFilteredItems.portfolio.length === 0 && 
         allFilteredItems.defi.length === 0 && (
          <div className="no-search-results">
            <p>No pages found for "{searchQuery}"</p>
          </div>
        )}

        {/* Account Section */}
        <div className="nav-section">
          <div className="nav-label">ACCOUNT</div>
          <Link
            to="/settings"
            className={`nav-item ${location.pathname === '/settings' ? 'active' : ''}`}
          >
            <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94L14.4 2.81c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/>
            </svg>
            <span className="nav-text">Settings</span>
          </Link>
          <button
            className="nav-item logout-btn"
            onClick={() => {
              logoutUser();
              navigate('/intro');
            }}
          >
            <NavIcon type="logout" />
            <span className="nav-text">Logout</span>
          </button>
        </div>

        {/* Keyboard shortcut hint */}
        <div className="sidebar-footer-hint">
          <span className="hint-text">Press <kbd>Ctrl+B</kbd> to toggle</span>
        </div>

        {/* User card at bottom */}
        <div className="sidebar-bottom">
          <div className="sidebar-user-card">
            <div className="sidebar-user-avatar">
              {profile.avatar
                ? <img src={profile.avatar} alt="avatar" />
                : <span>{(profile.fullName || profile.username || 'U').charAt(0).toUpperCase()}</span>
              }
            </div>
            <div className="sidebar-user-info">
              <div className="sidebar-user-name">{profile.fullName || profile.username || 'Guest'}</div>
              <div className="sidebar-user-email">{profile.email || 'Not logged in'}</div>
            </div>
          </div>
        </div>
      </nav>

      {/* Overlay when sidebar is open */}
      {isExpanded && <div className="sidebar-overlay" onClick={() => setIsExpanded(false)} />}
    </>
  );
};

// Simple icon component
const NavIcon = ({ type }) => {
  const icons = {
    grid: <><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></>,
    chart: <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>,
    dollar: <><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    wallet: <><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4z"/></>,
    box: <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>,
    'bar-chart': <><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></>,
    layers: <><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>,
    circle: <><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
  };

  return (
    <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      {icons[type]}
    </svg>
  );
};

export default Sidebar;
