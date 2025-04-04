"use client"

import type React from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../../Context/AuthContext"
import "./Sidebar.css"

const Sidebar = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = (e: React.MouseEvent) => {
    e.preventDefault() 
    logout() 
  }

  return (
    <aside className="sidebar-container">
      <div className="sidebar-content">
        <div className="sidebar-logo">🌐 EcoMap</div>
        <nav className="sidebar-nav">
          <Link to="/dashboard" className={`sidebar-link ${location.pathname === "/dashboard" ? "active" : ""}`}>
            <span className="nav-icon dashboard-icon"></span>
            Dashboard
          </Link>
          <Link to="/estadisticas" className={`sidebar-link ${location.pathname === "/estadisticas" ? "active" : ""}`}>
            <span className="nav-icon chart-icon"></span>
            Estadisticas
          </Link>
          <Link
            to="/parcelasEliminadas"
            className={`sidebar-link ${location.pathname === "/parcelasEliminadas" ? "active" : ""}`}
          >
            <span className="nav-icon map-icon"></span>
            Parcelas Eliminadas
          </Link>
        </nav>
      </div>
      <div className="sidebar-footer">
        <button className="sidebar-exit-btn" onClick={handleLogout}>
          <span className="sidebar-exit-icon">🚪</span>
          Salir
        </button>
      </div>
    </aside>
  )
}

export default Sidebar