const express = require('express');
const router = express.Router();
const { readData, writeData, generateId } = require('../config/database');
const creditManager = require('../services/creditManager');

// Get credit balances
router.get('/balances', (req, res) => {
    try {
        const data = readData();
        const balances = data.credit_balances.map(balance => {
            const vendor = data.vendors.find(v => v.VendorID === balance.VendorID);
            return {
                ...balance,
                VendorName: vendor ? vendor.Name : 'Unknown Vendor'
            };
        }).sort((a, b) => b.RemainingCredits - a.RemainingCredits);

        res.json(balances);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get vendor services
router.get('/vendor-services/:vendorId', (req, res) => {
    try {
        const { vendorId } = req.params;
        const data = readData();
        const services = data.vendor_services.filter(vs => vs.VendorID === vendorId);
        res.json(services);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get all vendor services
router.get('/vendor-services', (req, res) => {
    try {
        const data = readData();
        res.json(data.vendor_services);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add vendor service
router.post('/vendor-services', (req, res) => {
    try {
        const { vendorID, serviceName, description } = req.body;
        const data = readData();

        const existingService = data.vendor_services.find(
            vs => vs.VendorID === vendorID && vs.ServiceName === serviceName
        );

        if (existingService) {
            return res.status(400).json({ error: 'Service already exists for this vendor' });
        }

        const newService = {
            ServiceID: generateId(),
            VendorID: vendorID,
            ServiceName: serviceName,
            Description: description,
            CreatedDate: new Date().toISOString()
        };

        data.vendor_services.push(newService);
        writeData(data);

        res.json({ success: true, message: 'Vendor service added successfully', service: newService });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get vendor transactions
router.get('/vendor-transactions', (req, res) => {
    try {
        const data = readData();
        const transactions = data.vendor_transactions.map(transaction => {
            const vendor = data.vendors.find(v => v.VendorID === transaction.VendorID);
            return {
                ...transaction,
                VendorName: vendor ? vendor.Name : 'Unknown Vendor'
            };
        }).sort((a, b) => new Date(b.PurchaseDate) - new Date(a.PurchaseDate));

        res.json(transactions);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add vendor transaction (purchase credits)
router.post('/vendor-transactions', (req, res) => {
    try {
        const { vendorID, serviceName, purchaseDate, priceUSD, credits, notes } = req.body;
        const data = readData();

        const vendor = data.vendors.find(v => v.VendorID === vendorID);
        if (!vendor) {
            return res.status(400).json({ error: 'Vendor not found' });
        }

        const newTransaction = {
            TransactionID: generateId(),
            VendorID: vendorID,
            ServiceName: serviceName,
            PurchaseDate: purchaseDate,
            PriceUSD: parseFloat(priceUSD),
            Credits: parseInt(credits),
            Notes: notes || '',
            CreatedDate: new Date().toISOString()
        };

        data.vendor_transactions.push(newTransaction);
        creditManager.updateCreditBalance(data, vendorID, serviceName, parseInt(credits));
        writeData(data);

        res.json({ success: true, message: 'Purchase recorded and credits added successfully', transaction: newTransaction });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
