import React, { useState } from 'react';
import Home from './components/Home';
import Archaeology from './components/Archaeology';
import BibleReader from './components/BibleReader';
import StudyCenter from './components/StudyCenter';
import Login from './components/Login';
import NavigationArrows from './components/NavigationArrows';
import Favorites from './components/Favorites';
import Profile from './components/Profile';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentPage('home'); // Reset to home page on logout
  };

  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'archaeology':
        return <Archaeology onNavigate={setCurrentPage} />;
      case 'reader':
        return <BibleReader onNavigate={setCurrentPage} />;
      case 'study':
        return <StudyCenter onNavigate={setCurrentPage} />;
      case 'favorites':
        return <Favorites onNavigate={setCurrentPage} />;
      case 'profile':
        return <Profile onNavigate={setCurrentPage} onLogout={handleLogout} />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="antialiased relative">
      {renderPage()}
      {currentPage !== 'favorites' && currentPage !== 'profile' && (
        <NavigationArrows currentPage={currentPage} onNavigate={setCurrentPage} />
      )}
    </div>
  );
}
