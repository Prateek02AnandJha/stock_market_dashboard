// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useAuth } from '../context/AuthContext'
// import StockCard from '../components/stock/StockCard'
// import api from '../services/api'

// function DashboardPage() {
//   const { user, updateWatchlist } = useAuth()
//   const [watchlist, setWatchlist] = useState([])
//   const [searchQuery, setSearchQuery] = useState('')
//   const [searchResults, setSearchResults] = useState([])
//   const [searching, setSearching] = useState(false)
//   const navigate = useNavigate()

//   useEffect(() => {
//     fetchWatchlist()
//   }, [])

//   const fetchWatchlist = async () => {
//     try {
//       const res = await api.get('/watchlist')
//       setWatchlist(res.data)
//     } catch (err) {
//       console.error('Could not load watchlist')
//     }
//   }

//   const handleSearch = async (e) => {
//     e.preventDefault()
//     if (!searchQuery.trim()) return
//     setSearching(true)
//     setSearchResults([])
//     try {
//       const res = await api.get(`/stocks/search/${searchQuery.trim()}`)
//       setSearchResults(res.data)
//     } catch {
//       setSearchResults([])
//     } finally {
//       setSearching(false)
//     }
//   }

//   const handleRemove = (symbol) => {
//     const updated = watchlist.filter((w) => w.symbol !== symbol)
//     setWatchlist(updated)
//     updateWatchlist(updated)
//   }

//   return (
//     <div className="main-content">
//       <div className="page-header">
//         <div>
//           <h1>Welcome back, {user?.name} 👋</h1>
//           <p className="page-subtitle">Here's your market overview</p>
//         </div>
//       </div>

//       {/* Summary Cards */}
//       <div className="summary-cards">
//         <div className="summary-card">
//           <span className="card-icon">⭐</span>
//           <div>
//             <p className="card-label">Watchlist</p>
//             <h3 className="card-value">{watchlist.length} Stocks</h3>
//           </div>
//         </div>
//         <div className="summary-card">
//           <span className="card-icon">👤</span>
//           <div>
//             <p className="card-label">Account Type</p>
//             <h3 className="card-value">{user?.role === 'admin' ? 'Admin' : 'Standard'}</h3>
//           </div>
//         </div>
//         <div className="summary-card">
//           <span className="card-icon">📅</span>
//           <div>
//             <p className="card-label">Member Since</p>
//             <h3 className="card-value">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Today'}</h3>
//           </div>
//         </div>
//       </div>

//       {/* Search */}
//       <div className="section-card">
//         <h2 className="section-title">Search Stocks</h2>
//         <form onSubmit={handleSearch} className="search-row">
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search by symbol or company name (e.g. AAPL, Tesla)"
//           />
//           <button type="submit" className="btn-primary" disabled={searching}>
//             {searching ? 'Searching...' : 'Search'}
//           </button>
//         </form>

//         {searchResults.length > 0 && (
//           <div className="search-results">
//             {searchResults.map((s) => (
//               <div
//                 key={s.symbol}
//                 className="result-row"
//                 onClick={() => navigate(`/stock/${s.symbol}`)}
//               >
//                 <div>
//                   <strong>{s.symbol}</strong>
//                   <span className="muted-text"> — {s.companyName}</span>
//                 </div>
//                 <span className="exchange-tag">{s.exchange}</span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* Watchlist */}
//       <div className="section-card">
//         <h2 className="section-title">My Watchlist ({watchlist.length})</h2>
//         {watchlist.length === 0 ? (
//           <div className="empty-state">
//             <p>No stocks added yet. Search for a stock and go to its detail page to add it.</p>
//           </div>
//         ) : (
//           <div className="watchlist-grid">
//             {watchlist.map((stock) => (
//               <StockCard key={stock.symbol} stock={stock} onRemove={handleRemove} />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default DashboardPage

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'

const quickStocks = ['AAPL', 'TSLA', 'GOOGL', 'MSFT', 'AMZN', 'NVDA']

function DashboardPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searching, setSearching] = useState(false)
  const [txCount, setTxCount] = useState({ total: 0, pending: 0 })
  const navigate = useNavigate()

  useEffect(() => {
    const loadTxSummary = async () => {
      try {
        const res = await api.get('/transactions/my')
        const pending = res.data.filter((t) => t.status === 'pending').length
        setTxCount({ total: res.data.length, pending })
      } catch {
        // ignore
      }
    }
    loadTxSummary()
  }, [])

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    setSearching(true)
    setSearchResults([])
    try {
      const res = await api.get(`/stocks/search/${searchQuery.trim()}`)
      setSearchResults(res.data)
    } catch {
      setSearchResults([])
    } finally {
      setSearching(false)
    }
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1>Welcome back, {user?.name} 👋</h1>
          <p className="page-subtitle">Here's your account overview</p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="summary-card clickable" onClick={() => navigate('/watchlist')}>
          <span className="card-icon">⭐</span>
          <div>
            <p className="card-label">Watchlist</p>
            <h3 className="card-value">{user?.watchlist?.length || 0} Stocks</h3>
          </div>
        </div>
        <div className="summary-card clickable" onClick={() => navigate('/portfolio')}>
          <span className="card-icon">📋</span>
          <div>
            <p className="card-label">My Trades</p>
            <h3 className="card-value">{txCount.total} Requests</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">⏳</span>
          <div>
            <p className="card-label">Pending</p>
            <h3 className="card-value">{txCount.pending} Awaiting</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">👤</span>
          <div>
            <p className="card-label">Account</p>
            <h3 className="card-value">{user?.role === 'admin' ? 'Admin' : 'Standard'}</h3>
          </div>
        </div>
      </div>

      {/* Quick Search */}
      <div className="section-card">
        <h2 className="section-title">Quick Stock Search</h2>
        <form onSubmit={handleSearch} className="search-row">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter symbol or company name (e.g. AAPL, Tesla)"
          />
          <button type="submit" className="btn-primary" disabled={searching}>
            {searching ? 'Searching...' : 'Search'}
          </button>
        </form>
        {searchResults.length > 0 && (
          <div className="search-results">
            {searchResults.map((s) => (
              <div key={s.symbol} className="result-row" onClick={() => navigate(`/stock/${s.symbol}`)}>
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

      {/* Popular Stocks */}
      <div className="section-card">
        <h2 className="section-title">Popular Stocks</h2>
        <p className="muted-text" style={{ marginBottom: '14px' }}>Click any to view live price and chart</p>
        <div className="quick-stocks-grid">
          {quickStocks.map((sym) => (
            <div key={sym} className="quick-stock-tile" onClick={() => navigate(`/stock/${sym}`)}>
              <div className="quick-stock-badge">{sym.slice(0, 2)}</div>
              <span className="quick-stock-sym">{sym}</span>
              <span className="quick-stock-arrow">→</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Nav */}
      <div className="quick-nav-cards">
        <div className="quick-nav-card" onClick={() => navigate('/market')}>
          <span>🔍</span>
          <div>
            <strong>Market Search</strong>
            <p>Search and discover any stock</p>
          </div>
        </div>
        <div className="quick-nav-card" onClick={() => navigate('/watchlist')}>
          <span>⭐</span>
          <div>
            <strong>My Watchlist</strong>
            <p>View stocks you are tracking</p>
          </div>
        </div>
        <div className="quick-nav-card" onClick={() => navigate('/portfolio')}>
          <span>💼</span>
          <div>
            <strong>My Portfolio</strong>
            <p>See all your trade requests</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
