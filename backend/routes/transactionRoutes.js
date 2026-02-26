const express = require('express');
const router = express.Router();
const { createTransaction, getMyTransactions, getAllTransactions, updateStatus, getAllUsers } = require('../controllers/transactionController');
const protect = require('../middleware/authMiddleware');
const adminOnly = require('../middleware/adminMiddleware');

router.post('/', protect, createTransaction);
router.get('/my', protect, getMyTransactions);
router.get('/all', protect, adminOnly, getAllTransactions);
router.put('/:id/status', protect, adminOnly, updateStatus);
router.get('/users', protect, adminOnly, getAllUsers);

module.exports = router;
