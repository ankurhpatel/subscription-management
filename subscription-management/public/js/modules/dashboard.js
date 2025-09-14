import API from './api.js';

const DashboardModule = {
    async init() { this.loadHome(); },

    async loadHome() {
        try {
            const stats = await API.get('/dashboard/stats');
            console.log('Dashboard stats:', stats);
            // TODO: render stats into #statsGrid
        } catch (err) { console.error(err); }
    }
};

export default DashboardModule;
