// src/components/common/navbar/Navbar.jsx
import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import ThemeDropdown from '../themedropdown/ThemeDropdown';
import { useTheme } from '../../../context/ThemeContext';
import './Navbar.css';

const Navbar = ({ isSidebarCollapsed }) => {
  const location = useLocation();
  const [isThemeDropdownOpen, setIsThemeDropdownOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  
  // Determine page title and menu items based on current path
  const getPageConfig = () => {
    if (location.pathname === '/subscriptionplan') {
      return {
        title: 'Subscription Plans',
        menuItems: ['Add Plan', 'Import', 'Export']
      };
    }
    return {
      title: 'Dashboard',
      menuItems:[]
    };
  };

  const { title, menuItems } = getPageConfig();

  const handleThemeChange = (selectedTheme) => {
    console.log('Theme changed to:', selectedTheme);
    // Set the theme using ThemeContext
    setTheme(selectedTheme);
  };

  return (
    <header className={`app-navbar ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* Left section */}
      <div className="navbar-left">
        {menuItems.map((item, index) => (
          <button key={index} className="navbar-btn">
            {item}
          </button>
        ))}
      </div>

      {/* Right section */}
      <div className="navbar-right">
        <div className="theme-button-container">
          <button 
            className="navbar-btn theme-btn"
            onClick={() => setIsThemeDropdownOpen(!isThemeDropdownOpen)}
          >
            <i className="bi bi-moon"></i>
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
