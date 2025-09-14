const fs = require('fs');
const path = require('path');

const dataFile = path.join(__dirname, '../../data/subscription-data.json');

function readData() {
    try {
        const data = fs.readFileSync(dataFile, 'utf8');
        const parsedData = JSON.parse(data);

        // Ensure all required arrays exist
        if (!parsedData.vendors) parsedData.vendors = [];
        if (!parsedData.vendor_transactions) parsedData.vendor_transactions = [];
        if (!parsedData.vendor_services) parsedData.vendor_services = [];
        if (!parsedData.credit_balances) parsedData.credit_balances = [];
        if (!parsedData.credit_usage) parsedData.credit_usage = [];
        if (!parsedData.businessTransactions) parsedData.businessTransactions = [];
        if (!parsedData.customers) parsedData.customers = [];
        if (!parsedData.subscriptions) parsedData.subscriptions = [];
        if (!parsedData.payments) parsedData.payments = [];

        return parsedData;
    } catch (error) {
        const initialData = {
            customers: [],
            subscriptions: [],
            payments: [],
            vendors: [],
            vendor_transactions: [],
            vendor_services: [],
            credit_balances: [],
            credit_usage: [],
            businessTransactions: []
        };
        writeData(initialData);
        return initialData;
    }
}

function writeData(data) {
    // Ensure data directory exists
    const dataDir = path.dirname(dataFile);
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    fs.writeFileSync(dataFile, JSON.stringify(data, null, 2));
}

function generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 5);
}

module.exports = { readData, writeData, generateId };
