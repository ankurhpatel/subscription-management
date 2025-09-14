/*  public/js/modules/credits.js  */
import API from './api.js';

const CreditsModule = {
    init() {
        this.loadBalances();        // run once on start-up
    },

    async loadBalances() {
        const wrap = document.getElementById('creditBalancesList');
        if (!wrap) return;          // no target element

        try {
            const balances = await API.get('/credits/balances');
            wrap.innerHTML =
                balances.length
                    ? balances.map(b =>
                        `<div class="balance ${b.RemainingCredits < 10 ? 'low' : ''}">
                 <strong>${b.VendorName}</strong> —
                 ${b.RemainingCredits} credits
               </div>`).join('')
                    : '<p class="empty-state">No credit data yet</p>';
        } catch (err) {
            console.error('Load balances failed', err);
            wrap.textContent = 'Unable to load credits.';
        }
    }
};

export default CreditsModule;
