const User = require('../models/User');

const getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('watchlist');
    res.json(user.watchlist);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addToWatchlist = async (req, res) => {
  const { symbol, companyName } = req.body;
  try {
    const user = await User.findById(req.user.id);
    const already = user.watchlist.find((w) => w.symbol === symbol.toUpperCase());
    if (already) return res.status(400).json({ message: 'Already in watchlist' });

    user.watchlist.push({ symbol: symbol.toUpperCase(), companyName: companyName || '' });
    await user.save();
    res.json(user.watchlist);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const removeFromWatchlist = async (req, res) => {
  const { symbol } = req.params;
  try {
    const user = await User.findById(req.user.id);
    user.watchlist = user.watchlist.filter((w) => w.symbol !== symbol.toUpperCase());
    await user.save();
    res.json(user.watchlist);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getWatchlist, addToWatchlist, removeFromWatchlist };
