/*  Business cash-flow functions  */
import API from './api.js';

const BusinessModule = {
    init() {
        this.loadTransactions();           // run once on startup
    },

    async loadTransactions() {
        const wrap = document.getElementById('businessTransactionsList');
        if (!wrap) return;                 // page doesn’t contain the target element

        try {
            /* GET  /api/business/transactions  →  { balance, transactions:[…] } */
            const { balance, transactions } = await API.get('/business/transactions');

            wrap.innerHTML =
                `<h3>Current Balance: $${balance.toFixed(2)}</h3>` +
                transactions.map(t => `
          <div class="tx-card ${t.Type}">
            <strong>${t.Type === 'add' ? 'Add' : 'Withdraw'} $${t.Amount}</strong>
            <small>${new Date(t.Date).toLocaleDateString()}</small><br>
            <em>${t.Description || ''}</em>
          </div>
        `).join('');
        } catch (err) {
            console.error(err);
            wrap.textContent = 'Unable to load business transactions.';
        }
    }
};

export default BusinessModule;
