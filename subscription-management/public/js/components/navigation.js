// Navigation Component
const NavigationComponent = {
    sections: [
        { id: 'home', label: '📊 Dashboard', module: 'DashboardModule' },
        { id: 'pnl', label: '📈 P&L Statement', module: 'PNLModule' },
        { id: 'creditBalances', label: '💳 Credit Balances', module: 'CreditModule' },
        { id: 'customerView', label: '👤 Customer View', module: 'CustomerModule' },
        { id: 'addCustomer', label: '👤 Add Customer', module: 'CustomerModule' },
        { id: 'addSubscription', label: '📝 Add Subscription', module: 'SubscriptionModule' },
        { id: 'vendors', label: '🏭 Vendors', module: 'VendorModule' },
        { id: 'addVendor', label: '➕ Add Vendor', module: 'VendorModule' },
        { id: 'vendorServices', label: '🔧 Vendor Services', module: 'CreditModule' },
        { id: 'purchaseCredits', label: '💸 Purchase Credits', module: 'CreditModule' },
        { id: 'businessManagement', label: '💼 Business Management', module: 'BusinessModule' },
        { id: 'transactionHistory', label: '📊 Transaction History', module: 'TransactionModule' }
    ],

    init() {
        this.renderNavigation();
        this.showSection('home');
    },

    renderNavigation() {
        const nav = document.getElementById('navigation');
        nav.innerHTML = this.sections.map(section =>
            `<button onclick="showSection('${section.id}')" id="${section.id}Btn" class="${section.id === 'home' ? 'active' : ''}">${section.label}</button>`
        ).join('');
    },

    showSection(sectionId) {
        console.log('Navigating to:', sectionId);

        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });

        // Remove active class from nav buttons
        document.querySelectorAll('.nav button').forEach(btn => {
            btn.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        const targetButton = document.getElementById(sectionId + 'Btn');

        if (targetSection) {
            targetSection.classList.add('active');
            targetSection.style.display = 'block';
        }

        if (targetButton) {
            targetButton.classList.add('active');
        }

        // Load section-specific data
        this.loadSectionData(sectionId);

        // Update app state
        window.AppState.currentSection = sectionId;
    },

    loadSectionData(sectionId) {
        const sectionMap = {
            'home': () => window.DashboardModule.loadHome(),
            'pnl': () => window.PNLModule.populateYearDropdowns(),
            'creditBalances': () => window.CreditModule.loadBalances(),
            'customerView': () => window.CustomerModule.loadForView(),
            'addSubscription': () => window.SubscriptionModule.loadDependencies(),
            'vendors': () => window.VendorModule.loadDisplay(),
            'vendorServices': () => window.CreditModule.loadServicesDisplay(),
            'purchaseCredits': () => window.CreditModule.loadForPurchase(),
            'businessManagement': () => window.BusinessModule.loadTransactions(),
            'transactionHistory': () => window.TransactionModule.loadHistory()
        };

        const loadFunction = sectionMap[sectionId];
        if (loadFunction) {
            loadFunction();
        }
    }
};

export default NavigationComponent;
