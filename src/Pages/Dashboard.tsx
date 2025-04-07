"use client"

import { useEffect, useState } from "react"
import Sidebar from "../Components/Sidebar/Sidebar"
import Header from "../Components/Header/Header"
import Footer from "../Components/Footer/Footer"
import Card from "../Components/Cards/Card"
import Map from "../Components/Map/Map"
import "../Styles/Dashboard.css"
import { fetchExternalApiData, getParcelasEliminadas, fetchDatosGenerales } from "../Services/api"

interface SensorData {
  temperatura: number
  humedad: number
  lluvia: number
  sol: number
  fecha?: string
}

interface Parcela {
  id: number
  nombre: string
  latitud: number
  longitud: number
  ubicacion?: string
  tipo_cultivo: string
  responsable: string
  ultimo_riego: string
  eliminada?: boolean
}

const Dashboard = () => {
  const [parcelas, setParcelas] = useState<Parcela[]>([])
  const [parcelasEliminadas, setParcelasEliminadas] = useState<Parcela[]>([])
  const [sensorData, setSensorData] = useState<SensorData>({
    temperatura: 0,
    humedad: 0,
    lluvia: 0,
    sol: 0,
  })
  const [lastUpdate, setLastUpdate] = useState<string>("No hay datos")
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const fetchData = async () => {
    try {
      if (isLoading) {
        // Mantenemos isLoading para la primera carga
      } else {
        setIsRefreshing(true)
      }

      setError(null)

      const externalApiData = await fetchExternalApiData()
      console.log("Datos de API externa:", externalApiData)

      const parcelasExternas = externalApiData.parcelas || []

      const parcelasEliminadasData = await getParcelasEliminadas()
      console.log("Parcelas eliminadas:", parcelasEliminadasData)

      setParcelasEliminadas(parcelasEliminadasData)

      const sensorDataRes = await fetchDatosGenerales()
      console.log("Datos de sensores:", sensorDataRes)

      if (sensorDataRes && sensorDataRes.data) {
        setSensorData({
          temperatura: sensorDataRes.data.temperatura,
          humedad: sensorDataRes.data.humedad,
          lluvia: sensorDataRes.data.lluvia,
          sol: sensorDataRes.data.sol,
          fecha: sensorDataRes.data.fecha,
        })
      } else if (externalApiData.sensores) {
        setSensorData({
          temperatura: externalApiData.sensores.temperatura,
          humedad: externalApiData.sensores.humedad,
          lluvia: externalApiData.sensores.lluvia,
          sol: externalApiData.sensores.sol,
        })
      }

      setParcelas(parcelasExternas)

      setLastUpdate(new Date().toLocaleTimeString())
    } catch (err) {
      console.error("Error al obtener datos:", err)
      setError(err.message || "Error al cargar los datos")
      setSensorData({
        temperatura: -1,
        humedad: -1,
        lluvia: -1,
        sol: -1,
      })
    } finally {
      setIsLoading(false)
      setIsRefreshing(false)
    }
  }

  useEffect(() => {
    fetchData()

    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  const filtrarParcelasActivas = () => {
    if (!parcelasEliminadas.length) return parcelas

    const idsEliminados = new Set(parcelasEliminadas.map((p) => p.id))

    return parcelas.filter((parcela) => !idsEliminados.has(parcela.id))
  }

  const parcelasActivas = filtrarParcelasActivas()
  console.log("Parcelas activas para mostrar en el mapa:", parcelasActivas)

  return (
    <div className="dashboard-container">
      <Sidebar />

      <div className="dashboard-main">
        <Header />

        <main className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Dashboard</h1>
            <p className="dashboard-description">Panel de control con información general del sistema</p>

            {error && (
              <div className="dashboard-error">
                <h3 className="dashboard-error-title">Error</h3>
                <p className="dashboard-error-message">{error}</p>
                <button className="dashboard-error-button" onClick={fetchData}>
                  Reintentar
                </button>
              </div>
            )}
          </div>

          <div className="dashboard-grid">
            <div className="dashboard-map-container">
              <Map parcelas={parcelasActivas} isRefreshing={isLoading || isRefreshing} />
            </div>

            <div className="dashboard-cards-container">
              <div className="dashboard-cards-grid">
                <Card
                  title="Temperatura"
                  value={sensorData.temperatura.toFixed(1)}
                  unit="°C"
                  loading={isLoading || isRefreshing}
                />
                <Card
                  title="Humedad"
                  value={sensorData.humedad.toFixed(1)}
                  unit="%"
                  loading={isLoading || isRefreshing}
                />
                <Card
                  title="Lluvia"
                  value={sensorData.lluvia.toFixed(1)}
                  unit="mm"
                  loading={isLoading || isRefreshing}
                />
                <Card
                  title="Intensidad del Sol"
                  value={sensorData.sol.toFixed(1)}
                  unit="lux"
                  loading={isLoading || isRefreshing}
                />
              </div>

              <div className="dashboard-status">
                <p>Última actualización: {lastUpdate}</p>
                {sensorData.fecha && <p>Datos registrados: {new Date(sensorData.fecha).toLocaleString()}</p>}
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}

export default Dashboard

