function TransactionTable({ transactions }) {
  if (!transactions || transactions.length === 0) {
    return <div className="empty-state">No transactions found.</div>
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>Symbol</th>
            <th>Company</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total Value</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t._id}>
              <td><strong>{t.symbol}</strong></td>
              <td className="muted-text">{t.companyName || '—'}</td>
              <td>
                <span className={`type-badge ${t.type}`}>{t.type.toUpperCase()}</span>
              </td>
              <td>{t.quantity}</td>
              <td>${parseFloat(t.price).toFixed(2)}</td>
              <td>${(t.quantity * t.price).toFixed(2)}</td>
              <td>
                <span className={`status-badge ${t.status}`}>{t.status}</span>
              </td>
              <td className="muted-text">{new Date(t.createdAt).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TransactionTable
