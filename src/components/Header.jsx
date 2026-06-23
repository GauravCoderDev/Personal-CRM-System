import React from 'react';
import { Users, LayoutDashboard, Compass } from 'lucide-react';

export default function Header({ activeTab, setActiveTab }) {
  return (
    <header className="glass-panel" style={{ borderRadius: '0', borderLeft: 'none', borderRight: 'none', borderTop: 'none' }}>
      <div className="header-container">
        <div className="logo" onClick={() => setActiveTab('dashboard')}>
          <Compass size={28} />
          <span>AuraCRM</span>
        </div>
        <nav className="nav-links">
          <button
            className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={18} />
            <span>Dashboard</span>
          </button>
          <button
            className={`nav-btn ${activeTab === 'contacts' ? 'active' : ''}`}
            onClick={() => setActiveTab('contacts')}
          >
            <Users size={18} />
            <span>Contacts</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
