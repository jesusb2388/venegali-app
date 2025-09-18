import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home';
import IVAForm from './components/IVAForm';
import ISLRPlaceholder from './components/ISLRPlaceholder';

import './styles/layout.css';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const handleViewChange = (viewName) => {
    setCurrentView(viewName);
  };

  const renderView = () => {
    switch (currentView) {
      case 'iva':
        return <IVAForm />;
      case 'islr':
        return <ISLRPlaceholder />;
      case 'home':
      default:
        return <Home setView={handleViewChange} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar setView={handleViewChange} />
      <main className="main-content">
        <div className="content-wrapper">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

export default App;