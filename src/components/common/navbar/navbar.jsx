// src/components/common/navbar/Navbar.jsx
import React, { useState } from 'react';
// import location and navigate from react router
import { useLocation, useNavigate } from 'react-router-dom';
// import theme dropdown component
import ThemeDropdown from '../themedropdown/ThemeDropdown';
// import theme context
import { useTheme } from '../../../context/ThemeContext';
// import navbar css
import './Navbar.css';

const Navbar = ({ isSidebarCollapsed }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const { theme, setTheme, isDark, isCustom } = useTheme();
  
  // Determine page title and menu items based on current path
  const getPageConfig = () => {
    if (location.pathname === '/subscriptionplan') {
      return {
        title: 'Subscription Plans',
        // menu items for subscription plan
        menuItems: ['Subscription Plans', 'Add-on Plans']
      };
    }
    // The dashboard page will now display only the title "Dashboard" without any menu items
    if (location.pathname === '/dashboard') {
      return {
        title: 'Dashboard',
        menuItems: []
      };
    }
    return {
      title: 'Dashboard',
      menuItems:['Subscription Plans', 'Add-on Plans']
    };
  };

  const { title, menuItems } = getPageConfig();

  const handleThemeChange = (selectedTheme) => {
    console.log('Theme changed to:', selectedTheme);
    // Set the theme using ThemeContext
    setTheme(selectedTheme);
  };
// handle menu click function
  const handleMenuClick = (item) => {
    if (item === 'Dashboard') {
      navigate('/dashboard');
    } else if (item === 'Subscription Plans') {
      navigate('/subscriptionplan');
    } else if (item === 'Add-on Plans') {
      navigate('/addonplans');
    }
  };

  return (
    <header className={`app-navbar ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Left section */}
      <div className="navbar-left">
        {menuItems.map((item, index) => (
          // Menu button with click handler
          <button 
            key={index} 
            className="navbar-btn"
            onClick={() => handleMenuClick(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Right section */}
      <div className="navbar-right">
        <div className="theme-button-container">
          {/* Theme button */}
          <button 
            className="navbar-btn theme-btn"
            onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
          >
            {isCustom ? (
              <i className="bi bi-palette-fill"></i>
            ) : isDark ? (
              <i className="bi bi-moon-fill"></i>
            ) : (
              <i className="bi bi-sun-fill"></i>
            )}
          </button>

          <ThemeDropdown 
            isOpen={isThemeDropdownOpen}
            onClose={() => setIsThemeDropdownOpen(false)}
            onThemeChange={handleThemeChange}
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
