const express = require('express');
const router = express.Router();
const { readData, writeData, generateId } = require('../config/database');

// Get all customers
router.get('/', (req, res) => {
    try {
        const data = readData();
        res.json(data.customers);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add new customer
router.post('/', (req, res) => {
    try {
        const { name, email, phone } = req.body;
        const data = readData();

        const existingCustomer = data.customers.find(c => c.Email && c.Email.toLowerCase() === email.toLowerCase());
        if (existingCustomer) {
            return res.status(400).json({ error: 'Customer with this email already exists' });
        }

        const newCustomer = {
            CustomerID: generateId(),
            Name: name,
            Email: email,
            Phone: phone,
            CreatedDate: new Date().toISOString()
        };

        data.customers.push(newCustomer);
        writeData(data);

        res.json({ success: true, message: 'Customer added successfully', customer: newCustomer });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get customer transactions
router.get('/:customerId/transactions', (req, res) => {
    try {
        const { customerId } = req.params;
        const data = readData();

        const customer = data.customers.find(c => c.CustomerID === customerId);
        if (!customer) {
            return res.status(404).json({ error: 'Customer not found' });
        }

        const subscriptions = data.subscriptions
            .filter(s => s.CustomerID === customerId)
            .map(sub => ({
                ...sub,
                Classification: sub.Classification || 'General'
            }));

        // Group by classification
        const groupedSubscriptions = {};
        subscriptions.forEach(sub => {
            const classification = sub.Classification;
            if (!groupedSubscriptions[classification]) {
                groupedSubscriptions[classification] = [];
            }
            groupedSubscriptions[classification].push(sub);
        });

        const totalPaid = subscriptions.reduce((sum, sub) => sum + parseFloat(sub.AmountPaid || 0), 0);
        const totalMonths = subscriptions.reduce((sum, sub) => sum + parseInt(sub.CreditsUsed || 0), 0);

        res.json({
            customer,
            subscriptions,
            groupedSubscriptions,
            summary: {
                totalPaid,
                totalMonths,
                totalTransactions: subscriptions.length
            }
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
