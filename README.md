# StockPro - MERN Stock Market Dashboard

Full-stack stock market dashboard with sidebar layout, user/admin panel, JWT auth, real-time data from Twelve Data API.

## Tech Stack
- **Backend:** Node.js, Express.js, MongoDB Atlas, JWT, bcryptjs
- **Frontend:** React (Vite), React Router v6, Axios, Recharts
- **Stock API:** Twelve Data (twelvedata.com)
- **Deployment:** Render (backend) + Vercel (frontend)

---

## Project Structure

```
stockpro/
├── backend/
│   ├── server.js
│   ├── config/db.js
│   ├── models/ (User.js, Transaction.js)
│   ├── controllers/ (auth, stock, watchlist, transaction)
│   ├── routes/
│   └── middleware/ (authMiddleware, adminMiddleware)
└── frontend/
    └── src/
        ├── context/ (AuthContext, ThemeContext)
        ├── pages/ (Dashboard, Market, StockDetails, Portfolio, Admin, Login, Signup)
        ├── components/ (Sidebar, ProtectedRoute, forms, chart, table)
        └── services/api.js
```

---

## Setup

### Backend
```bash
cd backend
npm install
```

Create `.env` file:
```
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=any_long_random_string
TWELVE_DATA_API_KEY=your_key_from_twelvedata.com
```

```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
```

Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

```bash
npm run dev
```

---

## Make Yourself Admin
1. Sign up with any account
2. Go to MongoDB Atlas → your collection → Users
3. Find your user document and change `role: "user"` to `role: "admin"`
4. Log out and log back in

---

## Deployment

### Backend → Render
- Connect GitHub repo
- Set environment variables (PORT, MONGO_URI, JWT_SECRET, TWELVE_DATA_API_KEY)
- Build: `npm install`, Start: `node server.js`

### Frontend → Vercel
- Connect GitHub repo
- Add env variable: `VITE_API_URL=https://your-app.onrender.com/api`
- Deploy

---

## Key Features
- JWT-based login/signup with role system (user / admin)
- Sidebar navigation with watchlist badge count (from AuthContext)
- Dark/Light mode via ThemeContext (default: dark)
- Stock search with autocomplete using Twelve Data Symbol Search API
- Real-time quote: price, high, low, open, prev close, volume, % change
- 30-day area chart (green/red based on trend)
- Add/remove stocks from personal watchlist
- Submit buy/sell requests (stored in MongoDB as pending)
- Admin can approve or reject requests
- Filter transactions by status
- Fully responsive layout
