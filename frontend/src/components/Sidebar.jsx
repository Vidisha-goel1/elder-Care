import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Pill, 
  HeartPulse, 
  Calendar, 
  PhoneCall,
  HeartHandshake,
  Heart,
  Package
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isMobileOpen, closeMobileSidebar }) => {
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/residents', label: 'Residents', icon: Users },
    { path: '/medicines', label: 'Medicines', icon: Pill },
    { path: '/health', label: 'Health Records', icon: HeartPulse },
    { path: '/volunteers', label: 'Volunteers', icon: HeartHandshake },
    { path: '/activities', label: 'Activities', icon: Calendar },
    { path: '/donations', label: 'Donations', icon: Heart },
    { path: '/visitors', label: 'Visitor Log', icon: Users },
    { path: '/products', label: 'Pharmacy', icon: Package },
    { path: '/emergency', label: 'Emergency', icon: PhoneCall },
  ];

  return (
    <>
      <div className={`mobile-overlay ${isMobileOpen ? 'open' : ''}`} onClick={closeMobileSidebar}></div>
      <aside className={`sidebar ${isMobileOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <HeartHandshake className="sidebar-logo" size={32} />
          <h2 className="sidebar-title">ElderCare<br/><span style={{fontSize: '0.875rem', color: '#9CA3AF', fontWeight: 'normal'}}>Management</span></h2>
        </div>
        
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={closeMobileSidebar}
            >
              <item.icon className="nav-icon" />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>© 2024 NGO Admin</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
