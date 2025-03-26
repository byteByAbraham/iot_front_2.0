import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Charts from '../Components/Graficos/Charts';
import Sidebar from '../Components/Sidebar/Sidebar';
import Footer from '../Components/Footer/Footer';
import Header from '../Components/Header/Header';

const Estadisticas = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:3001/sensor-lecturas');
        const lecturas = response.data;

        if (lecturas && lecturas.length > 0) {
          const labels = lecturas.map((item: any) => item.fecha);
          const barData = lecturas.map((item: any) => item.temperatura);
          const lineData = lecturas.map((item: any) => item.humedad);
          const pieData = [50, 30, 20]; 
          const pieLabels = ['Cultivo A', 'Cultivo B', 'Cultivo C']; 

          setData({ labels, barData, lineData, pieData, pieLabels });
        } else {
          console.error('No se encontraron lecturas');
        }
      } catch (error) {
        console.error('Error al obtener los datos:', error);
      }
    };

    fetchData();
  }, []);

  if (!data) {
    return <p>Cargando datos...</p>;
  }

  return (
    <div className="estadisticas-container">
        <Sidebar/>
        <Header />

      <h2>Estadísticas del Sistema de Monitoreo IOT</h2>
      <Charts data={data} />
      <Footer />
    </div>
  );
};

export default Estadisticas;
