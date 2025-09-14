function calculateDashboardStats(data) {
    const today = new Date();
    const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
    const monthFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

    // Revenue and cost calculations
    const totalRevenue = data.subscriptions.reduce((sum, sub) => sum + parseFloat(sub.AmountPaid || 0), 0);
    const totalVendorCosts = data.vendor_transactions.reduce((sum, trans) => sum + parseFloat(trans.PriceUSD || trans.Amount || 0), 0);

    // Credit calculations
    const totalCreditsPurchased = data.credit_balances.reduce((sum, balance) => sum + balance.TotalPurchased, 0);
    const totalCreditsUsed = data.credit_balances.reduce((sum, balance) => sum + balance.TotalUsed, 0);
    const totalCreditsRemaining = data.credit_balances.reduce((sum, balance) => sum + balance.RemainingCredits, 0);

    // PRECISE NET PROFIT FROM CREDIT SALES
    const totalCreditsSold = data.subscriptions.reduce((sum, sub) => sum + (parseInt(sub.CreditsUsed) || 0), 0);
    const avgCostPerCredit = totalCreditsPurchased > 0 ? totalVendorCosts / totalCreditsPurchased : 0;

    // Calculate exact profit from each credit sold
    const netProfitFromCreditSales = data.subscriptions.reduce((sum, sub) => {
        const creditsUsed = parseInt(sub.CreditsUsed) || 0;
        const revenue = parseFloat(sub.AmountPaid) || 0;
        const cost = creditsUsed * avgCostPerCredit;
        return sum + (revenue - cost);
    }, 0);

    const profitPerCreditSold = totalCreditsSold > 0 ? netProfitFromCreditSales / totalCreditsSold : 0;
    const revenuePerCreditSold = totalCreditsSold > 0 ? totalRevenue / totalCreditsSold : 0;

    // Business transactions impact
    const businessTransactions = data.businessTransactions || [];
    let businessNetCashFlow = 0;
    businessTransactions.forEach(trans => {
        if (trans.Type === 'add') businessNetCashFlow += trans.Amount;
        else if (trans.Type === 'withdraw') businessNetCashFlow -= trans.Amount;
    });

    const finalNetProfit = netProfitFromCreditSales + businessNetCashFlow;
    const lowCreditServices = data.credit_balances.filter(balance => balance.RemainingCredits < 10);

    return {
        totalCustomers: data.customers.length,
        totalSubscriptions: data.subscriptions.length,
        activeSubscriptions: data.subscriptions.filter(s => s.Status === 'active').length,
        weeklyExpiring: data.subscriptions.filter(sub => {
            const expDate = new Date(sub.ExpirationDate);
            return expDate >= today && expDate <= weekFromNow && sub.Status === 'active';
        }).length,
        monthlyExpiring: data.subscriptions.filter(sub => {
            const expDate = new Date(sub.ExpirationDate);
            return expDate >= today && expDate <= monthFromNow && sub.Status === 'active';
        }).length,
        totalRevenue: totalRevenue,
        totalVendorCosts: totalVendorCosts,
        totalCreditsSold: totalCreditsSold,
        netProfitFromCreditSales: netProfitFromCreditSales,
        profitPerCreditSold: profitPerCreditSold,
        revenuePerCreditSold: revenuePerCreditSold,
        avgCostPerCredit: avgCostPerCredit,
        finalNetProfit: finalNetProfit,
        businessCashFlow: businessNetCashFlow,
        totalVendors: data.vendors.length,
        totalCreditsRemaining: totalCreditsRemaining,
        totalCreditsUsed: totalCreditsUsed,
        totalCreditsPurchased: totalCreditsPurchased,
        lowCreditAlerts: lowCreditServices.length,
        profitMargin: totalRevenue > 0 ? ((netProfitFromCreditSales) / totalRevenue * 100) : 0
    };
}

function calculateMonthlyPL(data, month, year) {
    const monthStart = new Date(year, month - 1, 1);
    const monthEnd = new Date(year, month, 0, 23, 59, 59);

    const filteredSubs = data.subscriptions.filter(sub => {
        const start = new Date(sub.StartDate);
        return start >= monthStart && start <= monthEnd;
    });

    const totalVendorCosts = data.vendor_transactions.reduce((sum, trans) => sum + parseFloat(trans.PriceUSD || 0), 0);
    const totalCreditsPurchased = data.credit_balances.reduce((sum, balance) => sum + balance.TotalPurchased, 0);
    const avgCostPerCredit = totalCreditsPurchased > 0 ? totalVendorCosts / totalCreditsPurchased : 0;

    const totalRevenue = filteredSubs.reduce((sum, sub) => sum + parseFloat(sub.AmountPaid || 0), 0);
    const totalCreditsUsed = filteredSubs.reduce((sum, sub) => sum + parseInt(sub.CreditsUsed || 0), 0);
    const totalCosts = totalCreditsUsed * avgCostPerCredit;
    const netProfit = totalRevenue - totalCosts;

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    return {
        period: `${monthNames[month - 1]} ${year}`,
        totalRevenue,
        totalCosts,
        netProfit,
        totalCreditsUsed,
        avgCostPerCredit,
        subscriptionCount: filteredSubs.length
    };
}

function calculateYearlyPL(data, year) {
    const yearStart = new Date(year, 0, 1);
    const yearEnd = new Date(year, 11, 31, 23, 59, 59);

    const filteredSubs = data.subscriptions.filter(sub => {
        const start = new Date(sub.StartDate);
        return start >= yearStart && start <= yearEnd;
    });

    const totalVendorCosts = data.vendor_transactions.reduce((sum, trans) => sum + parseFloat(trans.PriceUSD || 0), 0);
    const totalCreditsPurchased = data.credit_balances.reduce((sum, balance) => sum + balance.TotalPurchased, 0);
    const avgCostPerCredit = totalCreditsPurchased > 0 ? totalVendorCosts / totalCreditsPurchased : 0;

    const totalRevenue = filteredSubs.reduce((sum, sub) => sum + parseFloat(sub.AmountPaid || 0), 0);
    const totalCreditsUsed = filteredSubs.reduce((sum, sub) => sum + parseInt(sub.CreditsUsed || 0), 0);
    const totalCosts = totalCreditsUsed * avgCostPerCredit;
    const netProfit = totalRevenue - totalCosts;

    return {
        period: `Year ${year}`,
        totalRevenue,
        totalCosts,
        netProfit,
        totalCreditsUsed,
        avgCostPerCredit,
        subscriptionCount: filteredSubs.length
    };
}

module.exports = {
    calculateDashboardStats,
    calculateMonthlyPL,
    calculateYearlyPL
};
