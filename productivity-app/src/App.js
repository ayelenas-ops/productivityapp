import React, { useState } from 'react';
import Schedule from './pages/Schedule';
import HabitTracker from './pages/HabitTracker';
import ScreenTime from './pages/ScreenTime';
import DistractionList from './pages/DistractionList';
import NoList from './pages/NoList';
import './App.css';

const tabs = [
  { id: 'schedule', label: 'Schedule', emoji: '📅' },
  { id: 'habits', label: 'Hábitos', emoji: '✨' },
  { id: 'screentime', label: 'Pantalla', emoji: '📱' },
  { id: 'distractions', label: 'Distracciones', emoji: '🚫' },
  { id: 'nolist', label: 'Lista No', emoji: '💅' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('schedule');

  const renderPage = () => {
    switch (activeTab) {
      case 'schedule': return <Schedule />;
      case 'habits': return <HabitTracker />;
      case 'screentime': return <ScreenTime />;
      case 'distractions': return <DistractionList />;
      case 'nolist': return <NoList />;
      default: return <Schedule />;
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>✨ my productive life</h1>
          <p className="header-subtitle">porque mereces brillar 💖</p>
        </div>
      </header>

      <nav className="app-nav">
        {tabs.map(tab => (
          <button
            key={tab.id}
            className={`nav-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="nav-emoji">{tab.emoji}</span>
            <span className="nav-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      <main className="app-main">
        {renderPage()}
      </main>

      <footer className="app-footer">
        <p>hecho con 💕 para ser la mejor versión de mí</p>
      </footer>
    </div>
  );
}
