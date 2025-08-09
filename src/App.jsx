import React, { useEffect, useState } from 'react';
import './App.css';
import CurrencySelector from './components/CurrencySelector';
import ExchangeRateDisplay from './components/ExchangeRateDisplay';
import ExchangeRateChart from './components/ExchangeRateChart';
import { fetchExchangeRate, fetchHistoricalRates } from './services/exchangeAPI';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currencies, setCurrencies] = useState([]);
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('BRL');
  const [exchangeRate, setExchangeRate] = useState(null);
  const [historicalData, setHistoricalData] = useState(null);
  const [rateChange, setRateChange] = useState(null);
  const [amount, setAmount] = useState(1);

  useEffect(() => {
    const supportedCurrencies = [
      'USD', 'EUR', 'BRL', 'GBP', 'JPY', 'AUD', 'CAD', 'CHF', 'CNY', 'INR'
    ];
    setCurrencies(supportedCurrencies);
  }, []);

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  useEffect(() => {
    async function loadData() {
      try {
        const rate = await fetchExchangeRate(fromCurrency, toCurrency);
        setExchangeRate(rate);

        const { labels, values } = await fetchHistoricalRates(fromCurrency, toCurrency);
        setHistoricalData({ labels, values });

        if (values.length >= 2) {
          const previousRate = values[values.length - 2];
          const changePercent = ((rate - previousRate) / previousRate) * 100;
          setRateChange(changePercent.toFixed(2));
        } else {
          setRateChange(null);
        }
      } catch (error) {
        console.error('Erro ao buscar dados:', error);
      }
    }

    loadData();
  }, [fromCurrency, toCurrency]);

  return (
    <div className={`app-wrapper ${darkMode ? 'dark-mode' : ''}`}>
      <div className="app-container">
        <h1>Conversor de Moedas</h1>

        <CurrencySelector
          currencies={currencies}
          fromCurrency={fromCurrency}
          toCurrency={toCurrency}
          onFromChange={setFromCurrency}
          onToChange={setToCurrency}
          onSwap={handleSwap}
        />

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="theme-toggle"
        >
          Modo {darkMode ? 'Claro ☀️' : 'Escuro 🌙'}
        </button>

        <div style={{ marginBottom: '1rem' }}>
          <label>
            Valor:
            <input
              type="number"
              value={amount}
              min="0"
              onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
              style={{ marginLeft: '0.5rem', padding: '0.4rem', borderRadius: '5px', width: '100px' }}
            />
          </label>
        </div>

        <ExchangeRateDisplay
          from={fromCurrency}
          to={toCurrency}
          rate={exchangeRate}
          rateChange={rateChange}
        />

        {exchangeRate !== null && (
          <h2>
            {amount} {fromCurrency} = {(amount * exchangeRate).toFixed(2)} {toCurrency}
          </h2>
        )}

        {historicalData && (
          <ExchangeRateChart
            labels={historicalData.labels}
            values={historicalData.values}
            from={fromCurrency}
            to={toCurrency}
          />
        )}

        <footer className="footer">
          <p>Desenvolvido por Flaviane © {new Date().getFullYear()}</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
