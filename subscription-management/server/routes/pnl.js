const express = require('express');
const router = express.Router();
const { readData } = require('../config/database');
const calculationService = require('../services/calculationService');

// Get monthly P&L
router.get('/monthly', (req, res) => {
    try {
        const { month, year } = req.query;
        if (!month || !year) return res.status(400).json({ error: 'Month and Year are required' });

        const data = readData();
        const result = calculationService.calculateMonthlyPL(data, parseInt(month), parseInt(year));
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get yearly P&L
router.get('/yearly', (req, res) => {
    try {
        const { year } = req.query;
        if (!year) return res.status(400).json({ error: 'Year is required' });

        const data = readData();
        const result = calculationService.calculateYearlyPL(data, parseInt(year));
        res.json(result);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
