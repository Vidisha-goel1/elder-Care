import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu, Bell, UserCircle, AlertTriangle } from 'lucide-react';
import Sidebar from './Sidebar';
import './Layout.css';

const Layout = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  return (
    <div className="app-container">
      <Sidebar isMobileOpen={isMobileOpen} closeMobileSidebar={() => setIsMobileOpen(false)} />
      
      <main className="main-content">
        <header className="mobile-header">
          <button className="mobile-menu-btn" onClick={toggleSidebar}>
            <Menu size={24} />
          </button>
          <div className="header-actions">
            <button className="icon-btn"><Bell size={20} /></button>
            <button className="icon-btn"><UserCircle size={24} /></button>
          </div>
        </header>

        <div className="content-wrapper animate-fade-in">
          <Outlet />
        </div>

        <button 
          className="global-sos-btn shadow-lg hover:scale-105 transition"
          onClick={() => navigate('/emergency')}
          title="Emergency Help"
        >
          <AlertTriangle size={24} color="white" />
          <span className="sr-only">SOS</span>
        </button>
      </main>
    </div>
  );
};

export default Layout;
