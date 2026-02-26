import { useState, useEffect } from 'react'
import TransactionTable from '../components/trading/TransactionTable'
import api from '../services/api'

function PortfolioPage() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/transactions/my')
        setTransactions(res.data)
      } catch {
        console.error('Failed to load transactions')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const filtered = filter === 'all' ? transactions : transactions.filter((t) => t.status === filter)

  const counts = {
    all: transactions.length,
    pending: transactions.filter((t) => t.status === 'pending').length,
    approved: transactions.filter((t) => t.status === 'approved').length,
    rejected: transactions.filter((t) => t.status === 'rejected').length,
  }

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1>My Portfolio</h1>
          <p className="page-subtitle">All your buy and sell requests</p>
        </div>
      </div>

      {/* Quick stats */}
      <div className="summary-cards">
        <div className="summary-card">
          <span className="card-icon">📋</span>
          <div>
            <p className="card-label">Total Requests</p>
            <h3 className="card-value">{counts.all}</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">⏳</span>
          <div>
            <p className="card-label">Pending</p>
            <h3 className="card-value">{counts.pending}</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">✅</span>
          <div>
            <p className="card-label">Approved</p>
            <h3 className="card-value">{counts.approved}</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">❌</span>
          <div>
            <p className="card-label">Rejected</p>
            <h3 className="card-value">{counts.rejected}</h3>
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="filter-row">
          {['all', 'pending', 'approved', 'rejected'].map((f) => (
            <button
              key={f}
              className={filter === f ? 'filter-btn active' : 'filter-btn'}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)} ({counts[f]})
            </button>
          ))}
        </div>

        {loading ? (
          <p className="muted-text">Loading transactions...</p>
        ) : (
          <TransactionTable transactions={filtered} />
        )}
      </div>
    </div>
  )
}

export default PortfolioPage
