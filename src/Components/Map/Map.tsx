import React, { useEffect } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import './Map.css';

const Map = ({ parcelas }: any) => {
  useEffect(() => {
    mapboxgl.accessToken = 'pk.eyJ1IjoiYXN0cm9ncjE2IiwiYSI6ImNtODRvaXRxcDEwdGUya29zdm9najY2YzYifQ.sYq3Wt4uufTQM0_CohRR0g'; 
    const map = new mapboxgl.Map({
      container: 'map', 
      style: 'mapbox://styles/mapbox/streets-v11', 
      center: [-86.8918, 21.0619], 
      zoom: 12,
    });

    parcelas.forEach((parcela: any) => {
      console.log(parcela.latitud, parcela.longitud);
      new mapboxgl.Marker({
        color: "#e63946", 
      })
        .setLngLat([parcela.longitud, parcela.latitud])
        .setPopup(new mapboxgl.Popup().setHTML(`
          <h3>${parcela.nombre}</h3>
          <p><strong>Tipo de cultivo:</strong> ${parcela.tipo_cultivo}</p>
          <p><strong>Responsable:</strong> ${parcela.responsable}</p>
          <p><strong>Último riego:</strong> ${new Date(parcela.ultimo_riego).toLocaleString()}</p>
        `)) 
        .addTo(map);
    });

    return () => map.remove();
  }, [parcelas]);

  return <div id="map" className="iot-map" />;
};

export default Map;
