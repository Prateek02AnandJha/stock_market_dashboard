// express ke framework ko import kar rahi hai without express low level http likhna pdega
const express = require('express');
// cors backend ko allow krta hai frontend se request ke liye
const cors = require('cors');
// Cross-Origin Resource Sharing
// environment variables ko load krta hai 
const dotenv = require('dotenv');
// khud ka bnaya hua function hai jo mongo db se connection bnnata hai
const connectDB = require('./config/db');

// loads all variables from your .env
dotenv.config();
// mongodb se connect krta hai
connectDB();

// app becomes my main server sbkuch isse attach ho jata hai
const app = express();
// enables cross
app.use(cors());
// read json data from request(middleware allow krta hai)
app.use(express.json());

// yeh line decide krega konsa request kis file mein handle hoga
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/stocks', require('./routes/stockRoutes'));
app.use('/api/watchlist', require('./routes/watchlistRoutes'));
app.use('/api/transactions', require('./routes/transactionRoutes'));

app.get('/', (req, res) => {
  res.send('StockPro API is running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// start the server and listen the client request