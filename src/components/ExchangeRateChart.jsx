import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const ExchangeRateChart = ({ labels, values, toCurrency }) => {
  if (!labels || !values || values.length === 0) return null;

  const data = {
    labels,
    datasets: [
      {
        label: 'Taxa de câmbio',
        data: values,
        fill: false,
        borderColor: '#007bff',
        backgroundColor: '#007bff',
        tension: 0.25,
        pointRadius: 4,
        pointHoverRadius: 6,
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: (context) => {
            const value = context.raw;
            return ` ${typeof value === 'number' ? value.toFixed(4) : value} ${toCurrency || ''}`;
          }
        }
      },
      legend: {
        display: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        ticks: {
          callback: (value) => typeof value === 'number' ? value.toFixed(2) : value,
        },
        grid: {
          color: '#f0f0f0',
        }
      }
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto' }}>
      <h3>Histórico (últimos 7 dias)</h3>
      <Line data={data} options={options} />
    </div>
  );
};

export default ExchangeRateChart;
