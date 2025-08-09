

const BASE_URL = 'https://api.frankfurter.app';

export async function fetchExchangeRate(from, to) {
  try {
    const res = await fetch(`${BASE_URL}/latest?from=${from}&to=${to}`);
    const data = await res.json();
    if (!data.rates || data.rates[to] === undefined) throw new Error('Taxa não encontrada');
    return data.rates[to];
  } catch (e) {
    console.error('Erro ao buscar taxa atual:', e);
    throw e;
  }
}

export async function fetchHistoricalRates(from, to) {
  try {
    const end = new Date();
    const start = new Date();
    start.setDate(end.getDate() - 6);
    const format = d => d.toISOString().slice(0, 10);

    const res = await fetch(`${BASE_URL}/${format(start)}..${format(end)}?from=${from}&to=${to}`);
    const data = await res.json();

    if (!data.rates) throw new Error('Dados históricos não encontrados');
    
    const labels = Object.keys(data.rates).sort();
    const values = labels.map(date => data.rates[date][to]);

    return { labels, values };
  } catch (e) {
    console.error('Erro ao buscar histórico:', e);
    throw e;
  }
}
