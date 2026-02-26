const axios = require('axios');

const API_KEY = process.env.TWELVE_DATA_API_KEY;
const BASE = 'https://api.twelvedata.com';


const getQuote = async (req, res) => {
  const { symbol } = req.params;

  try {
    const response = await axios.get(`${BASE}/quote`, {
      params: {
        symbol: symbol.toUpperCase(),
        apikey: API_KEY,
      },
    });

    const d = response.data;

    if (d.status === 'error' || d.code) {
      return res.status(404).json({ message: d.message || 'Stock not found' });
    }

    res.json({
      symbol: d.symbol,
      companyName: d.name,
      price: parseFloat(d.close),
      open: parseFloat(d.open),
      high: parseFloat(d.high),
      low: parseFloat(d.low),
      prevClose: parseFloat(d.previous_close),
      change: parseFloat(d.change),
      changePercent: parseFloat(d.percent_change).toFixed(2) + '%',
      volume: parseInt(d.volume),
      exchange: d.exchange,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Failed to fetch quote' });
  }
};

const getHistory = async (req, res) => {
  const { symbol } = req.params;

  try {
    const response = await axios.get(`${BASE}/time_series`, {
      params: {
        symbol: symbol.toUpperCase(),
        interval: '1day',
        outputsize: 30,
        apikey: API_KEY,
      },
    });

    const d = response.data;

    if (d.status === 'error' || !d.values) {
      return res.status(404).json({ message: 'History not found' });
    }

    const history = d.values
      .map((item) => ({
        date: item.datetime,
        close: parseFloat(item.close),
        open: parseFloat(item.open),
        high: parseFloat(item.high),
        low: parseFloat(item.low),
        volume: parseInt(item.volume),
      }))
      .reverse();

    res.json(history);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Failed to fetch history' });
  }
};

const searchStocks = async (req, res) => {
  const { query } = req.params;

  try {
    const response = await axios.get(`${BASE}/symbol_search`, {
      params: {
        symbol: query,
        apikey: API_KEY,
      },
    });

    const results = response.data.data || [];
    const filtered = results.slice(0, 6).map((s) => ({
      symbol: s.symbol,
      companyName: s.instrument_name,
      exchange: s.exchange,
    }));

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: 'Search failed' });
  }
};

module.exports = { getQuote, getHistory, searchStocks };
