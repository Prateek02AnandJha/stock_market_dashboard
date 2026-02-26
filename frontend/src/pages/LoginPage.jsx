import LoginForm from '../components/auth/LoginForm'

function LoginPage() {
  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-branding">
          <h2>Track. Trade. Grow.</h2>
          <p>Real-time stock data, smart watchlists, and a complete trading dashboard — all in one place.</p>
          <div className="auth-stats">
            <div className="stat"><strong>Live</strong><span>Market Data</span></div>
            <div className="stat"><strong>Secure</strong><span>JWT Auth</span></div>
            <div className="stat"><strong>Fast</strong><span>Dashboard</span></div>
          </div>
        </div>
      </div>
      <div className="auth-right">
        <LoginForm />
      </div>
    </div>
  )
}

export default LoginPage
