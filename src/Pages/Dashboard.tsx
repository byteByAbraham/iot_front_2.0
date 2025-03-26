import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Sidebar from '../Components/Sidebar/Sidebar';
import Header from '../Components/Header/Header';
import Footer from '../Components/Footer/Footer';
import Card from '../Components/Cards/Card';
import Map from '../Components/Map/Map';
import '../Styles/Dashboard.css';

interface SensorData {
  temperatura: number;
  humedad: number;
  lluvia: number;
  sol: number;
  fecha?: string;
}

const Dashboard = () => {
  const [parcelas, setParcelas] = useState<any[]>([]);
  const [sensorData, setSensorData] = useState<SensorData>({
    temperatura: 0,
    humedad: 0,
    lluvia: 0,
    sol: 0
  });
  const [lastUpdate, setLastUpdate] = useState<string>('No hay datos');
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      const parcelasRes = await axios.get('http://localhost:3001/parcelas');
      setParcelas(parcelasRes.data);

      const { data } = await axios.get(
        `http://localhost:3001/datos-generales/ultimo?t=${Date.now()}`
      );

      console.log('Respuesta del backend:', data);

      if (!data.success) {
        throw new Error(data.message || 'Error al obtener datos');
      }

      setSensorData({
        temperatura: data.data.temperatura,
        humedad: data.data.humedad,
        lluvia: data.data.lluvia,
        sol: data.data.sol,
        fecha: data.data.fecha
      });

      setLastUpdate(new Date().toLocaleTimeString());
    } catch (err) {
      console.error('Error al obtener datos:', err);
      setError(err.message || 'Error al cargar los datos');
      setSensorData({
        temperatura: -1,
        humedad: -1,
        lluvia: -1,
        sol: -1
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    
    const interval = setInterval(fetchData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Cargando datos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <h3>Error</h3>
        <p>{error}</p>
        <button onClick={fetchData}>Reintentar</button>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Sidebar />
      
      <div className="dashboard-main">
        <Header />

        <main className="dashboard-content">
          <div className="dashboard-grid">
            <div className="dashboard-map-container">
              <Map parcelas={parcelas} />
            </div>

            <div className="dashboard-cards-container">
              <div className="dashboard-cards-grid">
                <Card 
                  title="Temperatura" 
                  value={sensorData.temperatura.toFixed(1)} 
                  unit="°C" 
                  loading={isLoading}
                />
                <Card 
                  title="Humedad" 
                  value={sensorData.humedad.toFixed(1)} 
                  unit="%" 
                  loading={isLoading}
                />
                <Card 
                  title="Lluvia" 
                  value={sensorData.lluvia.toFixed(1)} 
                  unit="mm" 
                  loading={isLoading}
                />
                <Card 
                  title="Intensidad del Sol" 
                  value={sensorData.sol.toFixed(1)} 
                  unit="lux" 
                  loading={isLoading}
                />
              </div>
              
              <div className="dashboard-status">
                <p>Última actualización: {lastUpdate}</p>
                {sensorData.fecha && (
                  <p>Datos registrados: {new Date(sensorData.fecha).toLocaleString()}</p>
                )}
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;