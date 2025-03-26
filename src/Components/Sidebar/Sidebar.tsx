import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar-container">
      <div className="sidebar-content">
        <div className="sidebar-logo">🌐</div>
        <nav className="sidebar-nav">
          <Link to="/dashboard" className="sidebar-link active">
            <span className="nav-icon dashboard-icon"></span>
            Dashboard
          </Link>
          <Link to="/estadisticas" className="sidebar-link">
            <span className="nav-icon chart-icon"></span>
            Estadisticas
          </Link>
          <Link to="/Parcelas-eliminadas" className="sidebar-link">
            <span className="nav-icon map-icon"></span>
            Parcelas Eliminadas
          </Link>
        </nav>
      </div>
      <div className="sidebar-footer">
        <Link to="/">
          <button className="sidebar-exit-btn">
            <span className="sidebar-exit-icon">🚪</span>
            Salir
          </button>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;