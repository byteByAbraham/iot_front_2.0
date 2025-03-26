import React, { useRef, useEffect, useState } from 'react';
import { Line, Bar, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

interface ChartProps {
  data: any;
}

const Charts: React.FC<ChartProps> = ({ data }) => {
  const [chartKey, setChartKey] = useState(0); 

  useEffect(() => {
    setChartKey(prevKey => prevKey + 1); 
  }, [data]);

  const barData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Lecturas',
        data: data.barData,
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const lineData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Temperatura',
        data: data.lineData,
        borderColor: 'rgba(75, 192, 192, 1)',
        tension: 0.1,
      },
    ],
  };

  const pieData = {
    labels: data.pieLabels,
    datasets: [
      {
        data: data.pieData,
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56'],
      },
    ],
  };

  return (
    <div className="charts-container">
      <div className="chart">
        <h3>Gráfico de Barras</h3>
        <Bar key={chartKey} data={barData} />
      </div>
      <div className="chart">
        <h3>Gráfico de Líneas</h3>
        <Line key={chartKey} data={lineData} />
      </div>
      <div className="chart">
        <h3>Gráfico de Pastel</h3>
        <Pie key={chartKey} data={pieData} />
      </div>
    </div>
  );
};

export default Charts;
