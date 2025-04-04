"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import ParcelasList from "../Components/ParcelaList/ParcelasList"
import Sidebar from "../Components/Sidebar/Sidebar"
import Header from "../Components/Header/Header"
import Footer from "../Components/Footer/Footer"
import "../Styles/ParcelasEliminadas.css"

interface Parcela {
  id: string | number
  nombre: string
  responsable: string
  ubicacion: string
  tipo_cultivo: string
  ultimo_riego: string
  fecha_eliminacion: string
}

const ParcelasEliminadas = () => {
  const [parcelas, setParcelas] = useState<Parcela[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchParcelasEliminadas = async () => {
      try {
        const response = await axios.get("http://localhost:3001/parcelas/eliminadas")

        // Asegurarse de que cada parcela tenga una fecha de eliminación
        const parcelasConFechaEliminacion = response.data.map((parcela: Parcela) => {
          if (!parcela.fecha_eliminacion) {
            // Si no tiene fecha de eliminación, asignar la fecha actual
            return {
              ...parcela,
              fecha_eliminacion: new Date().toISOString(),
            }
          }
          return parcela
        })

        setParcelas(parcelasConFechaEliminacion)
        setError(null)
      } catch (error) {
        console.error("Error al obtener las parcelas eliminadas:", error)
        setError("No se pudieron cargar las parcelas eliminadas. Por favor, intente nuevamente.")
      } finally {
        setLoading(false)
      }
    }

    fetchParcelasEliminadas()
  }, [])

  return (
    <div className="app-container">
      <div className="main-content">
        <Sidebar />
        <div className="dashboard-main">
          <Header />
          <div className="dashboard-content">
            <div className="parcelas-eliminadas-container">
              <h1 className="parcelas-eliminadas-title">Parcelas Eliminadas</h1>
              <p className="parcelas-eliminadas-description">
                Historial de parcelas que han sido eliminadas del sistema
              </p>

              {error && (
                <div className="parcelas-eliminadas-error">
                  <div className="parcelas-eliminadas-error-icon">!</div>
                  <div className="parcelas-eliminadas-error-content">
                    <p className="parcelas-eliminadas-error-message">{error}</p>
                    <button
                      className="parcelas-eliminadas-error-button"
                      onClick={() => {
                        setLoading(true)
                        setError(null)
                        // Reintentar la carga
                        axios
                          .get("http://localhost:3001/parcelas/eliminadas")
                          .then((response) => {
                            // Asegurarse de que cada parcela tenga una fecha de eliminación
                            const parcelasConFechaEliminacion = response.data.map((parcela: Parcela) => {
                              if (!parcela.fecha_eliminacion) {
                                return {
                                  ...parcela,
                                  fecha_eliminacion: new Date().toISOString(),
                                }
                              }
                              return parcela
                            })

                            setParcelas(parcelasConFechaEliminacion)
                            setError(null)
                          })
                          .catch((error) => {
                            console.error("Error al obtener las parcelas eliminadas:", error)
                            setError("No se pudieron cargar las parcelas eliminadas. Por favor, intente nuevamente.")
                          })
                          .finally(() => setLoading(false))
                      }}
                    >
                      Reintentar
                    </button>
                  </div>
                </div>
              )}

              {loading ? (
                <div className="parcelas-eliminadas-loading">
                  <div className="parcelas-eliminadas-loading-spinner"></div>
                  <p className="parcelas-eliminadas-loading-text">Cargando parcelas eliminadas...</p>
                </div>
              ) : (
                <div className="parcelas-eliminadas-content">
                  <ParcelasList parcelas={parcelas} />
                </div>
              )}
            </div>
          </div>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default ParcelasEliminadas

