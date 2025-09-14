/* ─────────────────────────────────────────────
   public/js/modules/customers.js
   ───────────────────────────────────────────── */
import API from './api.js';

const CustomersModule = {
    /* runs once at start-up */
    init() {
        console.log('CustomersModule initialised');
        this.refreshDropdown();
    },

    /* fills every <select id="selectCustomer"> with names */
    async refreshDropdown() {
        const sel = document.getElementById('selectCustomer');
        if (!sel) return;

        try {
            const customers = await API.get('/customers');
            sel.innerHTML =
                '<option value="">Choose customer…</option>' +
                customers
                    .map(c => `<option value="${c.CustomerID}">${c.Name}</option>`)
                    .join('');
        } catch (err) {
            console.error('Fetch customers failed', err);
        }
    },

    /* called by navigation.js → customerView() */
    async loadForView(customerID) {
        const wrap = document.getElementById('customerTransactions');
        if (!wrap || !customerID) return;

        try {
            /* GET /api/customers/:id/transactions */
            const tx = await API.get(`/customers/${customerID}/transactions`);

            wrap.innerHTML =
                tx.length
                    ? tx
                        .map(
                            t => `
        <div class="tx-row">
          <strong>${t.ServiceName}</strong>
          <span>${t.Credits} cr · $${t.Amount}</span>
          <small>${new Date(t.Date).toLocaleDateString()}</small>
        </div>`
                        )
                        .join('')
                    : '<p class="empty-state">No transactions for this customer.</p>';
        } catch (err) {
            console.error('Fetch customer transactions failed', err);
            wrap.textContent = 'Unable to load customer data.';
        }
    }
};

export default CustomersModule;
