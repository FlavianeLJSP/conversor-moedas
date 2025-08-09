// src/components/CurrencySelector.jsx

import React from 'react';
import './CurrencySelector.css';
import Flag from 'react-world-flags';

// Mapeamento código moeda -> código país para as bandeiras
const currencyToCountryCode = {
  USD: 'US',
  EUR: 'FR',  // Euro - usei França como exemplo
  BRL: 'BR',
  GBP: 'GB',
  JPY: 'JP',
  AUD: 'AU',
  CAD: 'CA',
  CHF: 'CH',
  CNY: 'CN',
  INR: 'IN',
};

const CurrencySelector = ({
  currencies,
  fromCurrency,
  toCurrency,
  onFromChange,
  onToChange,
  onSwap
}) => {
  return (
    <div className="currency-selector">
      <div className="currency-box">
        <label htmlFor="from">De:</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Flag code={currencyToCountryCode[fromCurrency]} style={{ width: 32 }} />
          <select
            id="from"
            value={fromCurrency}
            onChange={e => onFromChange(e.target.value)}
          >
            {currencies.map(cur => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button className="swap-btn" onClick={onSwap} title="Inverter moedas">
        ⇄
      </button>

      <div className="currency-box">
        <label htmlFor="to">Para:</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Flag code={currencyToCountryCode[toCurrency]} style={{ width: 32 }} />
          <select
            id="to"
            value={toCurrency}
            onChange={e => onToChange(e.target.value)}
          >
            {currencies.map(cur => (
              <option key={cur} value={cur}>
                {cur}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

export default CurrencySelector;
