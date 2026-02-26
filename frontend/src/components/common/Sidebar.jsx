import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useTheme } from '../../context/ThemeContext'

function Sidebar() {
  const { user, logout } = useAuth()
  const { darkMode, toggleTheme } = useTheme()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">📊</span>
        <span className="logo-text">StockPro</span>
      </div>

      {user && (
        <>
          <div className="sidebar-user">
            <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div className="user-details">
              <span className="user-name">{user.name}</span>
              <span className="user-role">{user.role}</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              <span className="nav-icon">🏠</span> Dashboard
            </NavLink>

            <NavLink to="/market" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
              <span className="nav-icon">🔍</span> Market Search
            </NavLink>

            {user.role === 'admin' ? (
              <NavLink to="/admin" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                <span className="nav-icon">⚙️</span> Admin Panel
              </NavLink>
            ) : (
              <NavLink to="/portfolio" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
                <span className="nav-icon">💼</span> My Portfolio
              </NavLink>
            )}

            {/* <NavLink to="/dashboard" className="nav-item">
              <span className="nav-icon">⭐</span>
              Watchlist
              {user.watchlist && user.watchlist.length > 0 && (
                <span className="badge">{user.watchlist.length}</span>
              )}
            </NavLink> */}
            <NavLink 
            to="/watchlist"
          className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
        >
          <span className="nav-icon">⭐</span>
          Watchlist
          {user.watchlist && user.watchlist.length > 0 && (
            <span className="badge">{user.watchlist.length}</span>
          )}
        </NavLink>
          </nav>
        </>
      )}

      <div className="sidebar-bottom">
        <button onClick={toggleTheme} className="theme-toggle">
          {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
        {user && (
          <button onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </button>
        )}
      </div>
    </aside>
  )
}

export default Sidebar
