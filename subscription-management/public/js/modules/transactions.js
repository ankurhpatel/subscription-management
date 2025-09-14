/*  Transactions history & import module  */
import API from './api.js';

const TransactionsModule = {
    init() {
        this.loadHistory();          // run once on start-up
    },

    async loadHistory() {
        const wrap = document.getElementById('transactionsHistory');
        if (!wrap) return;           // page doesn’t contain the target element

        try {
            const tx = await API.get('/credits/vendor-transactions');

            wrap.innerHTML =
                tx.length
                    ? tx.map(tr => `
              <div class="tx-card">
                <strong>${tr.VendorName}</strong> — ${tr.ServiceName}<br>
                ${tr.Credits} credits @ $${tr.PriceUSD}<br>
                <small>${new Date(tr.PurchaseDate).toLocaleDateString()}</small>
              </div>
            `).join('')
                    : '<p class="empty-state">No transactions yet</p>';
        } catch (err) {
            console.error('Load transactions failed', err);
            wrap.textContent = 'Unable to load transactions.';
        }
    }
};

export default TransactionsModule;
