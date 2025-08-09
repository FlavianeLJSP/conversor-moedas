// src/components/ExchangeRateDisplay.jsx
import React from 'react';
import './ExchangeRateDisplay.css';

const ExchangeRateDisplay = ({ from, to, rate, rateChange }) => {
  return (
    <div className="exchange-rate-box">
      <h2>Taxa de Câmbio Atual</h2>
      {rate ? (
        <>
          <p>
            <span className="rate-highlight">1 {from}</span> = 
            <span className="rate-value"> {rate.toFixed(4)} {to}</span>
          </p>
          {rateChange && (
            <p style={{ color: rateChange >= 0 ? 'green' : 'red' }}>
              Variação: {rateChange >= 0 ? '+' : ''}{rateChange}%
            </p>
          )}
        </>
      ) : (
        <p className="loading-text">Carregando taxa de câmbio...</p>
      )}
    </div>
  );
};

export default ExchangeRateDisplay;
