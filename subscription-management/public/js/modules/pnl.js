import API from '../utils/api.js';

const PNLModule = {
    init() {
        this.populateYearDropdowns();
    },

    showTab(tab) {
        document.querySelectorAll('#pnl .tab-button').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('#pnl .tab-content').forEach(c => c.classList.remove('active'));

        document.querySelector(`#pnl .tab-button[onclick*="${tab}"]`).classList.add('active');
        document.getElementById(tab).classList.add('active');
    },

    populateYearDropdowns() {
        const selectYear = document.getElementById('selectYear');
        const selectYearOnly = document.getElementById('selectYearOnly');
        const selectMonth = document.getElementById('selectMonth');

        if (!selectYear || !selectYearOnly) return;

        const currentYear = new Date().getFullYear();
        const currentMonth = new Date().getMonth() + 1;

        // Clear existing options
        selectYear.innerHTML = '';
        selectYearOnly.innerHTML = '';

        // Populate months
        const months = [
            'January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'
        ];

        selectMonth.innerHTML = months.map((month, index) =>
            `<option value="${index + 1}" ${index + 1 === currentMonth ? 'selected' : ''}>${month}</option>`
        ).join('');

        // Populate years
        for (let y = currentYear; y >= currentYear - 10; y--) {
            const optionM = `<option value="${y}" ${y === currentYear ? 'selected' : ''}>${y}</option>`;
            const optionY = `<option value="${y}" ${y === currentYear ? 'selected' : ''}>${y}</option>`;

            selectYear.innerHTML += optionM;
            selectYearOnly.innerHTML += optionY;
        }
    },

    async loadMonthly(event) {
        event.preventDefault();
        const month = document.getElementById('selectMonth').value;
        const year = document.getElementById('selectYear').value;

        try {
            const result = await API.get(`/pl/monthly?month=${month}&year=${year}`);
            this.renderPLResult('monthlyPLResult', result);
        } catch (error) {
            console.error('Error loading monthly P&L:', error);
            document.getElementById('monthlyPLResult').innerHTML = '<div class="error">Error loading P&L data</div>';
        }
    },

    async loadYearly(event) {
        event.preventDefault();
        const year = document.getElementById('selectYearOnly').value;

        try {
            const result = await API.get(`/pl/yearly?year=${year}`);
            this.renderPLResult('yearlyPLResult', result);
        } catch (error) {
            console.error('Error loading yearly P&L:', error);
            document.getElementById('yearlyPLResult').innerHTML = '<div class="error">Error loading P&L data</div>';
        }
    },

    renderPLResult(containerId, result) {
        const container = document.getElementById(containerId);

        if (result.error) {
            container.innerHTML = `<div class="error">${result.error}</div>`;
            return;
        }

        container.innerHTML = `
            <div class="pl-result">
                <h3>📊 P&L Statement - ${result.period}</h3>
                <div class="pl-metric">
                    <span><strong>📈 Total Revenue:</strong></span>
                    <span>$${result.totalRevenue.toFixed(2)}</span>
                </div>
                <div class="pl-metric">
                    <span><strong>💰 Total Costs:</strong></span>
                    <span>$${result.totalCosts.toFixed(2)}</span>
                </div>
                <div class="pl-metric">
                    <span><strong>📊 Credits Sold:</strong></span>
                    <span>${result.totalCreditsUsed} months</span>
                </div>
                <div class="pl-metric">
                    <span><strong>🔢 Subscriptions:</strong></span>
                    <span>${result.subscriptionCount} transactions</span>
                </div>
                <div class="pl-metric">
                    <span><strong>💵 Cost per Credit:</strong></span>
                    <span>$${result.avgCostPerCredit.toFixed(2)}</span>
                </div>
                <div class="pl-metric">
                    <span><strong>🏆 Net Profit from Sales:</strong></span>
                    <span>$${result.netProfit.toFixed(2)}</span>
                </div>
            </div>
        `;
    }
};

export default PNLModule;
