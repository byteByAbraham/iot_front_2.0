"use client"

import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from "react-router-dom"
import Login from "./Pages/Login"
import Register from "./Pages/Register"
import Dashboard from "./Pages/Dashboard"
import "./App.css"
import Estadisticas from "./Pages/Estadisticas"
import ParcelasEliminadas from "./Pages/ParcelasEliminadas"
import { AuthProvider, useAuth } from "./Context/AuthContext"
import { useEffect } from "react"
import type { JSX } from "react"

const RequireAuth = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />
  }

  return children
}

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  )
}

const AppRoutes = () => {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  useEffect(() => {
    if (!isAuthenticated && location.pathname !== "/" && location.pathname !== "/register") {
      window.location.href = "/"
    }
  }, [location, isAuthenticated])

  return (
    <Routes>
      {/* Modificado para que siempre muestre el Login en la ruta principal */}
      <Route path="/" element={<Login />} />
      <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Register />} />

      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <Dashboard />
          </RequireAuth>
        }
      />

      <Route
        path="/estadisticas"
        element={
          <RequireAuth>
            <Estadisticas />
          </RequireAuth>
        }
      />

      <Route
        path="/parcelasEliminadas"
        element={
          <RequireAuth>
            <ParcelasEliminadas />
          </RequireAuth>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App

