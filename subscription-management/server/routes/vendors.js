const express = require('express');
const router = express.Router();
const { readData, writeData, generateId } = require('../config/database');

// Get all vendors
router.get('/', (req, res) => {
    try {
        const data = readData();
        res.json(data.vendors);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Add new vendor
router.post('/', (req, res) => {
    try {
        const { name, contactEmail, contactPhone, description } = req.body;
        const data = readData();

        const newVendor = {
            VendorID: generateId(),
            Name: name,
            ContactEmail: contactEmail,
            ContactPhone: contactPhone,
            Description: description,
            CreatedDate: new Date().toISOString()
        };

        data.vendors.push(newVendor);
        writeData(data);

        res.json({ success: true, message: 'Vendor added successfully', vendor: newVendor });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
