import API from './api.js';

const VendorsModule = {
    async init() { this.loadDisplay(); },

    async loadDisplay() {
        const list = document.getElementById('vendorsList');
        if (!list) return;
        const vendors = await API.get('/vendors');
        list.innerHTML =
            vendors.length
                ? vendors.map(v => `<div class="card"><h4>${v.Name}</h4><p>${v.Description || ''}</p></div>`).join('')
                : '<p class="empty-state">No vendors yet</p>';
    }
};

export default VendorsModule;
