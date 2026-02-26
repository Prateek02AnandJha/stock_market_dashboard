import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import api from '../../services/api'

function StockCard({ stock, onRemove }) {
  const navigate = useNavigate()
  const { updateWatchlist } = useAuth()

  const handleRemove = async (e) => {
    e.stopPropagation()
    try {
      const res = await api.delete(`/watchlist/remove/${stock.symbol}`)
      updateWatchlist(res.data)
      if (onRemove) onRemove(stock.symbol)
    } catch (err) {
      console.error('Remove failed')
    }
  }

  return (
    <div className="stock-card" onClick={() => navigate(`/stock/${stock.symbol}`)}>
      <div className="stock-card-top">
        <div className="stock-symbol-badge">{stock.symbol.slice(0, 2)}</div>
        <button className="card-remove-btn" onClick={handleRemove} title="Remove">✕</button>
      </div>
      <h4 className="stock-symbol">{stock.symbol}</h4>
      {stock.companyName && <p className="stock-company">{stock.companyName}</p>}
      <p className="stock-hint">Click to view details →</p>
    </div>
  )
}

export default StockCard
