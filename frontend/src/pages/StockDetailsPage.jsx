import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import ChartComponent from '../components/stock/ChartComponent'
import api from '../services/api'

function StockDetailsPage() {
  const { symbol } = useParams()
  const { updateWatchlist } = useAuth()

  const [quote, setQuote] = useState(null)
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const [tradeType, setTradeType] = useState('buy')
  const [quantity, setQuantity] = useState(1)
  const [tradeMsg, setTradeMsg] = useState({ text: '', type: '' })
  const [watchMsg, setWatchMsg] = useState('')

  useEffect(() => {
    loadData()
  }, [symbol])

  const loadData = async () => {
    setLoading(true)
    setError('')
    try {
      const [qRes, hRes] = await Promise.all([
        api.get(`/stocks/quote/${symbol}`),
        api.get(`/stocks/history/${symbol}`),
      ])
      setQuote(qRes.data)
      setHistory(hRes.data)
    } catch {
      setError('Could not load stock data. Please check the symbol and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleAddWatchlist = async () => {
    try {
      const res = await api.post('/watchlist/add', {
        symbol: quote.symbol,
        companyName: quote.companyName,
      })
      updateWatchlist(res.data)
      setWatchMsg('Added to watchlist!')
    } catch (err) {
      setWatchMsg(err.response?.data?.message || 'Could not add')
    }
    setTimeout(() => setWatchMsg(''), 3000)
  }

  const handleTrade = async (e) => {
    e.preventDefault()
    try {
      await api.post('/transactions', {
        symbol: quote.symbol,
        companyName: quote.companyName,
        type: tradeType,
        quantity: parseInt(quantity),
        price: quote.price,
      })
      setTradeMsg({ text: `${tradeType.toUpperCase()} request submitted! Pending admin approval.`, type: 'success' })
    } catch {
      setTradeMsg({ text: 'Trade submission failed. Try again.', type: 'error' })
    }
    setTimeout(() => setTradeMsg({ text: '', type: '' }), 5000)
  }

  if (loading) return <div className="main-content"><div className="page-loading-inline">Loading stock data...</div></div>
  if (error) return <div className="main-content"><div className="alert alert-error">{error}</div></div>

  const isPositive = quote.change >= 0

  return (
    <div className="main-content">
      {/* Header */}
      <div className="stock-detail-header">
        <div>
          <div className="stock-title-row">
            <h1>{quote.symbol}</h1>
            <span className={`change-pill ${isPositive ? 'up' : 'down'}`}>
              {isPositive ? '▲' : '▼'} {Math.abs(quote.change).toFixed(2)} ({quote.changePercent})
            </span>
          </div>
          <p className="stock-company-name">{quote.companyName}</p>
          <p className="muted-text">{quote.exchange}</p>
        </div>
        <div className="stock-price-main">
          <span className="big-price">${quote.price.toFixed(2)}</span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-box">
          <span>Open</span>
          <strong>${quote.open?.toFixed(2) || '—'}</strong>
        </div>
        <div className="stat-box">
          <span>High</span>
          <strong className="text-green">${quote.high.toFixed(2)}</strong>
        </div>
        <div className="stat-box">
          <span>Low</span>
          <strong className="text-red">${quote.low.toFixed(2)}</strong>
        </div>
        <div className="stat-box">
          <span>Prev Close</span>
          <strong>${quote.prevClose.toFixed(2)}</strong>
        </div>
        <div className="stat-box">
          <span>Volume</span>
          <strong>{quote.volume ? quote.volume.toLocaleString() : '—'}</strong>
        </div>
      </div>

      {/* Watchlist Button */}
      <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button onClick={handleAddWatchlist} className="btn-outline">
          ⭐ Add to Watchlist
        </button>
        {watchMsg && <span className="feedback-text">{watchMsg}</span>}
      </div>

      {/* Two column layout: chart + trade form */}
      <div className="detail-grid">
        <div className="section-card chart-card">
          <h2 className="section-title">30-Day Price History</h2>
          <ChartComponent data={history} />
        </div>

        <div className="section-card trade-card">
          <h2 className="section-title">Place a Trade</h2>
          <form onSubmit={handleTrade} className="trade-form">
            <div className="trade-type-toggle">
              <button
                type="button"
                className={tradeType === 'buy' ? 'type-btn active-buy' : 'type-btn'}
                onClick={() => setTradeType('buy')}
              >
                Buy
              </button>
              <button
                type="button"
                className={tradeType === 'sell' ? 'type-btn active-sell' : 'type-btn'}
                onClick={() => setTradeType('sell')}
              >
                Sell
              </button>
            </div>

            <div className="field">
              <label>Quantity</label>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>

            <div className="trade-summary">
              <div className="trade-summary-row">
                <span>Price per share</span>
                <span>${quote.price.toFixed(2)}</span>
              </div>
              <div className="trade-summary-row total-row">
                <span>Estimated Total</span>
                <strong>${(quantity * quote.price).toFixed(2)}</strong>
              </div>
            </div>

            <button type="submit" className={`btn-trade ${tradeType === 'sell' ? 'sell' : ''}`}>
              Submit {tradeType.toUpperCase()} Request
            </button>
          </form>

          {tradeMsg.text && (
            <div className={`alert ${tradeMsg.type === 'success' ? 'alert-success' : 'alert-error'}`}>
              {tradeMsg.text}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StockDetailsPage
