const express = require('express');
const router = express.Router();
const { readData, writeData, generateId } = require('../config/database');

// Add money to business
router.post('/add-money', (req, res) => {
    try {
        const { amount, description, date } = req.body;
        const data = readData();

        const newTransaction = {
            BusinessTransactionID: generateId(),
            Type: 'add',
            Amount: parseFloat(amount),
            Description: description || '',
            Date: date || new Date().toISOString(),
            CreatedDate: new Date().toISOString()
        };

        data.businessTransactions.push(newTransaction);
        writeData(data);

        res.json({ success: true, message: 'Money added to business', transaction: newTransaction });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Withdraw money from business
router.post('/withdraw-money', (req, res) => {
    try {
        const { amount, description, date } = req.body;
        const data = readData();

        const newTransaction = {
            BusinessTransactionID: generateId(),
            Type: 'withdraw',
            Amount: parseFloat(amount),
            Description: description || '',
            Date: date || new Date().toISOString(),
            CreatedDate: new Date().toISOString()
        };

        data.businessTransactions.push(newTransaction);
        writeData(data);

        res.json({ success: true, message: 'Money withdrawn from business', transaction: newTransaction });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get business transactions and balance
router.get('/transactions', (req, res) => {
    try {
        const data = readData();
        const transactions = data.businessTransactions || [];

        let balance = 0;
        transactions.forEach(trans => {
            if (trans.Type === 'add') balance += trans.Amount;
            else if (trans.Type === 'withdraw') balance -= trans.Amount;
        });

        res.json({ balance, transactions: transactions.sort((a, b) => new Date(b.Date) - new Date(a.Date)) });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
