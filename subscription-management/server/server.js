/* ──────────────────────────────────────────
   server/server.js
   ────────────────────────────────────────── */
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');

const app = express();
const port = process.env.PORT || 3001;

/* --- middleware --- */
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

/* 1️⃣  STATIC FILES  — must be FIRST */
app.use(express.static(path.join(__dirname, '../public')));

/* 2️⃣  API ROUTES */
app.use('/api/customers', require('./routes/customers'));
app.use('/api/vendors', require('./routes/vendors'));
app.use('/api/subscriptions', require('./routes/subscriptions'));
app.use('/api/credits', require('./routes/credits'));
app.use('/api/business', require('./routes/business'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/pl', require('./routes/pnl'));

/* 3️⃣  SPA FALLBACK — must be LAST */
app.get('*', (req, res) =>
    res.sendFile(path.join(__dirname, '../public/index.html'))
);

/* create uploads/ on first run */
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

/* start server */
app.listen(port, () =>
    console.log('Server running at http://localhost:' + port)
);
