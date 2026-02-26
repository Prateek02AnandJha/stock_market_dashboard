import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import StockCard from '../components/stock/StockCard'
import api from '../services/api'

function WatchlistPage() {
  const { user, updateWatchlist } = useAuth()
  const [watchlist, setWatchlist] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    fetchWatchlist()
  }, [])

  const fetchWatchlist = async () => {
    try {
      const res = await api.get('/watchlist')
      setWatchlist(res.data)
    } catch (err) {
      console.error('Could not load watchlist')
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = (symbol) => {
    const updated = watchlist.filter((w) => w.symbol !== symbol)
    setWatchlist(updated)
    updateWatchlist(updated)
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1>My Watchlist ⭐</h1>
          <p className="page-subtitle">Stocks you are tracking</p>
        </div>
      </div>

      {loading ? (
        <p className="muted-text">Loading...</p>
      ) : watchlist.length === 0 ? (
        <div className="section-card">
          <div className="empty-state">
            <p>Your watchlist is empty.</p>
            <p style={{ marginTop: '8px' }}>
              Go to{' '}
              <span
                style={{ color: 'var(--primary)', cursor: 'pointer' }}
                onClick={() => navigate('/market')}
              >
                Market Search
              </span>{' '}
              and open any stock to add it here.
            </p>
          </div>
        </div>
      ) : (
        <div className="section-card">
          <p className="muted-text" style={{ marginBottom: '16px' }}>
            {watchlist.length} stock{watchlist.length > 1 ? 's' : ''} saved — click any to view details
          </p>
          <div className="watchlist-grid">
            {watchlist.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} onRemove={handleRemove} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default WatchlistPage
