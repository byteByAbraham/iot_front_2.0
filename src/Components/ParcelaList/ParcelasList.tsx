"use client"

import { useState } from "react"
import "./ParcelasList.css"

interface Parcela {
  id: string | number
  nombre: string
  responsable: string
  ubicacion: string
  tipo_cultivo: string
  ultimo_riego: string
  fecha_eliminacion?: string
}

interface ParcelasListProps {
  parcelas: Parcela[]
}

const ParcelasList = ({ parcelas }: ParcelasListProps) => {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Parcela | null
    direction: "ascending" | "descending"
  }>({
    key: null,
    direction: "ascending",
  })

  // Función para formatear la fecha correctamente
  const formatDate = (dateString: string) => {
    if (!dateString) return "No disponible"

    try {
      const date = new Date(dateString)
      if (isNaN(date.getTime())) return "No disponible"

      return date.toLocaleDateString() + " " + date.toLocaleTimeString().slice(0, 5)
    } catch (error) {
      return "No disponible"
    }
  }

  // Función para calcular cuánto tiempo ha pasado desde la eliminación
  const getTimeAgo = (dateString: string) => {
    if (!dateString) return ""

    try {
      const eliminationDate = new Date(dateString)
      if (isNaN(eliminationDate.getTime())) return ""

      const now = new Date()
      const diffTime = Math.abs(now.getTime() - eliminationDate.getTime())
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))

      if (diffDays === 0) {
        const diffHours = Math.floor(diffTime / (1000 * 60 * 60))
        if (diffHours === 0) {
          const diffMinutes = Math.floor(diffTime / (1000 * 60))
          return `Hace ${diffMinutes} minutos`
        }
        return `Hace ${diffHours} horas`
      } else if (diffDays === 1) {
        return "Hace 1 día"
      } else {
        return `Hace ${diffDays} días`
      }
    } catch (error) {
      return ""
    }
  }

  // Función para ordenar las parcelas
  const requestSort = (key: keyof Parcela) => {
    let direction: "ascending" | "descending" = "ascending"

    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending"
    }

    setSortConfig({ key, direction })
  }

  // Ordenar las parcelas según la configuración actual
  const sortedParcelas = [...parcelas].sort((a, b) => {
    if (!sortConfig.key) return 0

    const aValue = a[sortConfig.key]
    const bValue = b[sortConfig.key]

    if (aValue < bValue) {
      return sortConfig.direction === "ascending" ? -1 : 1
    }
    if (aValue > bValue) {
      return sortConfig.direction === "ascending" ? 1 : -1
    }
    return 0
  })

  // Función para renderizar el indicador de ordenamiento
  const getSortIndicator = (key: keyof Parcela) => {
    if (sortConfig.key !== key) return null

    return <span className="sort-indicator">{sortConfig.direction === "ascending" ? " ▲" : " ▼"}</span>
  }

  return (
    <div className="parcelas-list-container">
      {parcelas.length === 0 ? (
        <div className="parcelas-list-empty">
          <div className="parcelas-list-empty-icon">📋</div>
          <h3 className="parcelas-list-empty-title">No hay parcelas eliminadas</h3>
          <p className="parcelas-list-empty-text">No se encontraron registros de parcelas eliminadas en el sistema.</p>
        </div>
      ) : (
        <>
          <table className="parcelas-list-table">
            <thead className="parcelas-list-header">
              <tr className="parcelas-list-header-row">
                <th className="parcelas-list-header-cell sortable" onClick={() => requestSort("nombre")}>
                  Nombre {getSortIndicator("nombre")}
                </th>
                <th className="parcelas-list-header-cell sortable" onClick={() => requestSort("responsable")}>
                  Responsable {getSortIndicator("responsable")}
                </th>
                <th className="parcelas-list-header-cell sortable" onClick={() => requestSort("ubicacion")}>
                  Ubicación {getSortIndicator("ubicacion")}
                </th>
                <th className="parcelas-list-header-cell sortable" onClick={() => requestSort("tipo_cultivo")}>
                  Tipo Cultivo {getSortIndicator("tipo_cultivo")}
                </th>
                <th className="parcelas-list-header-cell sortable" onClick={() => requestSort("ultimo_riego")}>
                  Último Riego {getSortIndicator("ultimo_riego")}
                </th>
                <th className="parcelas-list-header-cell">Eliminada</th>
              </tr>
            </thead>
            <tbody className="parcelas-list-body">
              {sortedParcelas.map((parcela: any) => (
                <tr key={parcela.id} className="parcelas-list-row">
                  <td className="parcelas-list-cell parcelas-list-name">{parcela.nombre}</td>
                  <td className="parcelas-list-cell parcelas-list-responsable">{parcela.responsable}</td>
                  <td className="parcelas-list-cell parcelas-list-ubicacion">{parcela.ubicacion}</td>
                  <td className="parcelas-list-cell parcelas-list-tipo-cultivo">{parcela.tipo_cultivo}</td>
                  <td className="parcelas-list-cell parcelas-list-date">{formatDate(parcela.ultimo_riego)}</td>
                  <td className="parcelas-list-cell parcelas-list-elimination">
                    <span className="elimination-indicator">{getTimeAgo(parcela.fecha_eliminacion)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="parcelas-list-footer">
            <div className="parcelas-list-info">Mostrando {sortedParcelas.length} parcelas eliminadas</div>
          </div>
        </>
      )}
    </div>
  )
}

export default ParcelasList

