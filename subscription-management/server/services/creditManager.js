const { generateId } = require('../config/database');

function updateCreditBalance(data, vendorID, serviceName, creditsToAdd) {
    let creditBalance = data.credit_balances.find(
        cb => cb.VendorID === vendorID && cb.ServiceName === serviceName
    );

    if (!creditBalance) {
        creditBalance = {
            BalanceID: generateId(),
            VendorID: vendorID,
            ServiceName: serviceName,
            RemainingCredits: 0,
            TotalPurchased: 0,
            TotalUsed: 0,
            LastUpdated: new Date().toISOString()
        };
        data.credit_balances.push(creditBalance);
    }

    creditBalance.RemainingCredits += creditsToAdd;
    creditBalance.TotalPurchased += creditsToAdd;
    creditBalance.LastUpdated = new Date().toISOString();
}

function useCredits(data, vendorID, serviceName, creditsToUse, subscriptionID) {
    let creditBalance = data.credit_balances.find(
        cb => cb.VendorID === vendorID && cb.ServiceName === serviceName
    );

    if (!creditBalance || creditBalance.RemainingCredits < creditsToUse) {
        return { success: false, message: 'Insufficient credits' };
    }

    creditBalance.RemainingCredits -= creditsToUse;
    creditBalance.TotalUsed += creditsToUse;
    creditBalance.LastUpdated = new Date().toISOString();

    const creditUsage = {
        UsageID: generateId(),
        VendorID: vendorID,
        ServiceName: serviceName,
        SubscriptionID: subscriptionID,
        CreditsUsed: creditsToUse,
        UsageDate: new Date().toISOString()
    };
    data.credit_usage.push(creditUsage);

    return { success: true, remainingCredits: creditBalance.RemainingCredits };
}

module.exports = {
    updateCreditBalance,
    useCredits
};
