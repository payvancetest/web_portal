import React, { createContext, useContext, useState, useEffect } from 'react';
// Import theme CSS files directly
import '../theme/LightTheme.css';
import '../theme/DarkTheme.css';

// Create the theme context
const ThemeContext = createContext();

// Custom hook to use the theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Theme provider component
export const ThemeProvider = ({ children }) => {
  // Get initial theme from localStorage or default to 'light'
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme || 'light';
  });

  // Set theme function (for direct theme setting)
  const setThemeWithPersistence = (newTheme) => {
    setTheme(newTheme);
    // Save to localStorage
    localStorage.setItem('theme', newTheme);
  };

  // Toggle theme function
  const toggleTheme = () => {
    setTheme(prevTheme => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      // Save to localStorage
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  // Set theme on document element when theme changes
  useEffect(() => {
    const root = document.documentElement;
    
    // Set the data-theme attribute
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }
    
    // Update meta theme-color for mobile browsers
    let metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (!metaThemeColor) {
      metaThemeColor = document.createElement('meta');
      metaThemeColor.name = 'theme-color';
      document.head.appendChild(metaThemeColor);
    }
    metaThemeColor.content = theme === 'dark' ? '#111827' : '#ffffff';
    
    // Update body class for additional theme targeting
    document.body.className = theme === 'dark' ? 'dark-mode' : 'light-mode';
  }, [theme]);

  // Theme context value
  const value = {
    theme,
    setTheme: setThemeWithPersistence,
    toggleTheme,
    isLight: theme === 'light',
    isDark: theme === 'dark',
    isDarkMode: theme === 'dark',
    isLightMode: theme === 'light'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;