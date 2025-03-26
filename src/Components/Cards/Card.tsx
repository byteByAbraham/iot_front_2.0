import React from 'react';
import './Card.css';

interface CardProps {
  title: string;
  value: string;
  unit: string;
  loading?: boolean;
  icon?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, value, unit, loading = false, icon }) => {
  return (
    <div className={`iot-card ${loading ? 'loading' : ''}`}>
      <h3 className="iot-card-title">{title}</h3>
      {loading ? (
        <div className="iot-card-loading"></div>
      ) : (
        value === '-1' ? (
          <p className="iot-card-error">Error</p>
        ) : (
          <p className="iot-card-value">
            <span className="iot-card-number">{value}</span>
            <span className="iot-card-unit">{unit}</span>
          </p>
        )
      )}
    </div>
  );
};

export default Card;