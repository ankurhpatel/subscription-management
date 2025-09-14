const express = require('express');
const router = express.Router();
const { readData, writeData, generateId } = require('../config/database');
const creditManager = require('../services/creditManager');

// Get all subscriptions
router.get('/', (req, res) => {
    try {
        const data = readData();
        const subscriptions = data.subscriptions.map(sub => {
            const customer = data.customers.find(c => c.CustomerID === sub.CustomerID);
            return {
                ...sub,
                CustomerName: customer ? customer.Name : 'Unknown Customer',
                Classification: sub.Classification || 'General'
            };
        });
        res.json(subscriptions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get weekly expiring subscriptions
router.get('/weekly-expiring', (req, res) => {
    try {
        const data = readData();
        const today = new Date();
        const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

        const expiring = data.subscriptions.filter(sub => {
            const expDate = new Date(sub.ExpirationDate);
            return expDate >= today && expDate <= weekFromNow && sub.Status === 'active';
        }).map(sub => {
            const customer = data.customers.find(c => c.CustomerID === sub.CustomerID);
            return { ...sub, CustomerName: customer ? customer.Name : 'Unknown Customer' };
        });

        res.json(expiring);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get monthly expiring subscriptions
router.get('/monthly-expiring', (req, res) => {
    try {
        const data = readData();
        const today = new Date();
        const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

        const expiring = data.subscriptions.filter(sub => {
            const expDate = new Date(sub.ExpirationDate);
            return expDate >= today && expDate <= monthFromNow && sub.Status === 'active';
        }).map(sub => {
            const customer = data.customers.find(c => c.CustomerID === sub.CustomerID);
            return { ...sub, CustomerName: customer ? customer.Name : 'Unknown Customer' };
        });

        res.json(expiring);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add new subscription
router.post('/', (req, res) => {
    try {
        const { customerID, serviceName, startDate, creditsSelected, amountPaid, status, vendorID, vendorServiceName, notes, classification } = req.body;
        const data = readData();

        const customer = data.customers.find(c => c.CustomerID === customerID);
        if (!customer) {
            return res.status(400).json({ error: 'Customer not found' });
        }

        const startDateObj = new Date(startDate);
        const expirationDateObj = new Date(startDateObj);
        expirationDateObj.setMonth(expirationDateObj.getMonth() + parseInt(creditsSelected));
        expirationDateObj.setDate(expirationDateObj.getDate() - 1);

        const newSubscription = {
            SubscriptionID: generateId(),
            CustomerID: customerID,
            ServiceName: 'IT App Services',
            StartDate: startDate,
            ExpirationDate: expirationDateObj.toISOString().split('T')[0],
            AmountPaid: parseFloat(amountPaid),
            Status: status,
            VendorID: vendorID,
            VendorServiceName: vendorServiceName,
            CreditsUsed: parseInt(creditsSelected),
            Notes: notes || '',
            Classification: classification || 'General',
            CreatedDate: new Date().toISOString()
        };

        if (vendorID && vendorServiceName) {
            const creditResult = creditManager.useCredits(data, vendorID, vendorServiceName, parseInt(creditsSelected), newSubscription.SubscriptionID);
            if (!creditResult.success) {
                return res.status(400).json({ error: creditResult.message });
            }
        }

        data.subscriptions.push(newSubscription);
        writeData(data);

        res.json({ success: true, message: 'Subscription added successfully', subscription: newSubscription });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
