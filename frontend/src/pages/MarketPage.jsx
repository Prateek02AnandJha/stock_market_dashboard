import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

// some popular stocks to show by default
const popularStocks = ['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'AMZN', 'META', 'NVDA', 'NFLX']

function MarketPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)
  const navigate = useNavigate()

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)
    setSearched(true)
    try {
      const res = await api.get(`/stocks/search/${query.trim()}`)
      setResults(res.data)
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1>Market Search</h1>
          <p className="page-subtitle">Find any stock by name or ticker symbol</p>
        </div>
      </div>

      <div className="section-card">
        <form onSubmit={handleSearch} className="search-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a symbol or company name..."
            autoFocus
          />
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Searching...' : '🔍 Search'}
          </button>
        </form>

        {!searched && (
          <div className="popular-section">
            <p className="muted-text" style={{ marginBottom: '12px' }}>Popular stocks</p>
            <div className="popular-tags">
              {popularStocks.map((s) => (
                <button
                  key={s}
                  className="tag-btn"
                  onClick={() => navigate(`/stock/${s}`)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {searched && results.length === 0 && !loading && (
          <div className="empty-state">No results found for "{query}".</div>
        )}

        {results.length > 0 && (
          <div className="search-results">
            {results.map((s) => (
              <div
                key={s.symbol}
                className="result-row"
                onClick={() => navigate(`/stock/${s.symbol}`)}
              >
                <div>
                  <strong>{s.symbol}</strong>
                  <span className="muted-text"> — {s.companyName}</span>
                </div>
                <span className="exchange-tag">{s.exchange}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MarketPage
