// Import all modules
import NavigationComponent from './components/navigation.js';
import DashboardModule from './modules/dashboard.js';
import CustomerModule from './modules/customers.js';
import VendorModule from './modules/vendors.js';
import SubscriptionModule from './modules/subscriptions.js';
import CreditModule from './modules/credits.js';
import BusinessModule from './modules/business.js';
import PNLModule from './modules/pnl.js';
import TransactionModule from './modules/transactions.js';

// Global app state
window.AppState = {
    currentSection: 'home',
    vendors: [],
    customers: [],
    stats: {}
};

// Global modules for HTML onclick events
window.DashboardModule = DashboardModule;
window.CustomerModule = CustomerModule;
window.VendorModule = VendorModule;
window.SubscriptionModule = SubscriptionModule;
window.CreditModule = CreditModule;
window.BusinessModule = BusinessModule;
window.PNLModule = PNLModule;
window.TransactionModule = TransactionModule;

// Main app initialization
document.addEventListener('DOMContentLoaded', function () {
    console.log('🚀 Modular IT Services App Loading...');

    // Initialize components
    NavigationComponent.init();

    // Initialize all modules
    DashboardModule.init();
    CustomerModule.init();
    VendorModule.init();
    SubscriptionModule.init();
    CreditModule.init();
    BusinessModule.init();
    PNLModule.init();
    TransactionModule.init();

    console.log('✅ All modules loaded successfully');
});

// Global navigation function for HTML onclick events  
window.showSection = function (sectionId) {
    NavigationComponent.showSection(sectionId);
};
