const express = require('express');
const router = express.Router();
const { getQuote, getHistory, searchStocks } = require('../controllers/stockController');
const protect = require('../middleware/authMiddleware');

router.get('/quote/:symbol', protect, getQuote);
router.get('/history/:symbol', protect, getHistory);
router.get('/search/:query', protect, searchStocks);

module.exports = router;
