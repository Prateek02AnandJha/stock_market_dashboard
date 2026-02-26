import { useState, useEffect } from 'react'
import api from '../services/api'

function AdminPanelPage() {
  const [transactions, setTransactions] = useState([])
  const [users, setUsers] = useState([])
  const [tab, setTab] = useState('transactions')
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    const loadData = async () => {
      try {
        const [txRes, uRes] = await Promise.all([
          api.get('/transactions/all'),
          api.get('/transactions/users'),
        ])
        setTransactions(txRes.data)
        setUsers(uRes.data)
      } catch (err) {
        console.error('Admin data load failed')
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const handleStatus = async (id, status) => {
    try {
      const res = await api.put(`/transactions/${id}/status`, { status })
      setTransactions((prev) =>
        prev.map((t) => (t._id === id ? { ...t, status: res.data.status } : t))
      )
    } catch {
      alert('Failed to update status')
    }
  }

  const pending = transactions.filter((t) => t.status === 'pending')
  const approved = transactions.filter((t) => t.status === 'approved')
  const rejected = transactions.filter((t) => t.status === 'rejected')

  const filtered = filter === 'all' ? transactions
    : filter === 'pending' ? pending
    : filter === 'approved' ? approved
    : rejected

  if (loading) return <div className="main-content"><p className="muted-text">Loading admin data...</p></div>

  return (
    <div className="main-content">
      <div className="page-header">
        <div>
          <h1>Admin Panel</h1>
          <p className="page-subtitle">Manage all requests and users</p>
        </div>
      </div>

      {/* Stats */}
      <div className="summary-cards">
        <div className="summary-card">
          <span className="card-icon">👥</span>
          <div>
            <p className="card-label">Total Users</p>
            <h3 className="card-value">{users.length}</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">⏳</span>
          <div>
            <p className="card-label">Pending</p>
            <h3 className="card-value">{pending.length}</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">✅</span>
          <div>
            <p className="card-label">Approved</p>
            <h3 className="card-value">{approved.length}</h3>
          </div>
        </div>
        <div className="summary-card">
          <span className="card-icon">❌</span>
          <div>
            <p className="card-label">Rejected</p>
            <h3 className="card-value">{rejected.length}</h3>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="tab-row">
        <button className={tab === 'transactions' ? 'tab-btn active' : 'tab-btn'} onClick={() => setTab('transactions')}>
          Transactions ({transactions.length})
        </button>
        <button className={tab === 'users' ? 'tab-btn active' : 'tab-btn'} onClick={() => setTab('users')}>
          Users ({users.length})
        </button>
      </div>

      {tab === 'transactions' && (
        <div className="section-card">
          <div className="filter-row">
            {['all', 'pending', 'approved', 'rejected'].map((f) => (
              <button
                key={f}
                className={filter === f ? 'filter-btn active' : 'filter-btn'}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">No transactions here.</div>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Symbol</th>
                    <th>Type</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((t) => (
                    <tr key={t._id}>
                      <td>
                        <strong>{t.user?.name}</strong>
                        <br />
                        <small className="muted-text">{t.user?.email}</small>
                      </td>
                      <td><strong>{t.symbol}</strong></td>
                      <td>
                        <span className={`type-badge ${t.type}`}>{t.type.toUpperCase()}</span>
                      </td>
                      <td>{t.quantity}</td>
                      <td>${parseFloat(t.price).toFixed(2)}</td>
                      <td>${(t.quantity * t.price).toFixed(2)}</td>
                      <td>
                        <span className={`status-badge ${t.status}`}>{t.status}</span>
                      </td>
                      <td>
                        {t.status === 'pending' ? (
                          <div className="action-group">
                            <button
                              className="action-approve"
                              onClick={() => handleStatus(t._id, 'approved')}
                            >
                              ✓ Approve
                            </button>
                            <button
                              className="action-reject"
                              onClick={() => handleStatus(t._id, 'rejected')}
                            >
                              ✕ Reject
                            </button>
                          </div>
                        ) : (
                          <span className="muted-text">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'users' && (
        <div className="section-card">
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Watchlist</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id}>
                    <td><strong>{u.name}</strong></td>
                    <td className="muted-text">{u.email}</td>
                    <td>
                      <span className={`role-badge ${u.role}`}>{u.role}</span>
                    </td>
                    <td>{u.watchlist?.length || 0} stocks</td>
                    <td className="muted-text">{new Date(u.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminPanelPage
