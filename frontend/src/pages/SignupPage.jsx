import SignupForm from '../components/auth/SignupForm'

function SignupPage() {
  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-branding">
          <h2>Join StockPro Today</h2>
          <p>Create a free account and start tracking your favourite stocks with real-time data powered by Twelve Data.</p>
          <div className="auth-stats">
            <div className="stat"><strong>Free</strong><span>To Join</span></div>
            <div className="stat"><strong>Real</strong><span>Market Data</span></div>
            <div className="stat"><strong>Easy</strong><span>To Use</span></div>
          </div>
        </div>
      </div>
      <div className="auth-right">
        <SignupForm />
      </div>
    </div>
  )
}

export default SignupPage
