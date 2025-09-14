const express = require('express');
const router = express.Router();
const { readData } = require('../config/database');
const calculationService = require('../services/calculationService');

// Get dashboard stats
router.get('/stats', (req, res) => {
    try {
        const data = readData();
        const stats = calculationService.calculateDashboardStats(data);
        res.json(stats);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
