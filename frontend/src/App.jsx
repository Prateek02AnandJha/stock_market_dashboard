import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { ThemeProvider } from './context/ThemeContext'
import Sidebar from './components/common/Sidebar'
import ProtectedRoute from './components/common/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import MarketPage from './pages/MarketPage'
import StockDetailsPage from './pages/StockDetailsPage'
import PortfolioPage from './pages/PortfolioPage'
import AdminPanelPage from './pages/AdminPanelPage'
import WatchlistPage from './pages/WatchlistPage'
import { useAuth } from './context/AuthContext'


// layout wrapper with sidebar
function AppLayout({ children }) {
  const { user } = useAuth()
  if (!user) return children
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="app-main">{children}</div>
    </div>
  )
}

function AppRoutes() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><DashboardPage /></ProtectedRoute>
        } />
        <Route path="/market" element={
          <ProtectedRoute><MarketPage /></ProtectedRoute>
        } />
        <Route path="/stock/:symbol" element={
          <ProtectedRoute><StockDetailsPage /></ProtectedRoute>
        } />
        <Route path="/portfolio" element={
          <ProtectedRoute><PortfolioPage /></ProtectedRoute>
        } />
        <Route path="/admin" element={
          <ProtectedRoute adminOnly={true}><AdminPanelPage /></ProtectedRoute>
        } />
        <Route
          path="/watchlist"
          element={<ProtectedRoute><WatchlistPage /></ProtectedRoute>}
        />
      </Routes>
    </AppLayout>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
