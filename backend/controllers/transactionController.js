const Transaction = require('../models/Transaction');
const User = require('../models/User');

const createTransaction = async (req, res) => {
  const { symbol, companyName, type, quantity, price } = req.body;
  try {
    const transaction = await Transaction.create({
      user: req.user.id,
      symbol: symbol.toUpperCase(),
      companyName: companyName || '',
      type,
      quantity,
      price,
    });
    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getMyTransactions = async (req, res) => {
  try {
    const list = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const list = await Transaction.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const transaction = await Transaction.findById(id);
    if (!transaction) return res.status(404).json({ message: 'Not found' });

    transaction.status = status;
    await transaction.save();
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createTransaction, getMyTransactions, getAllTransactions, updateStatus, getAllUsers };
