function validateCustomer(customerData) {
    const errors = [];

    if (!customerData.name || customerData.name.trim().length === 0) {
        errors.push('Customer name is required');
    }

    if (!customerData.email || !isValidEmail(customerData.email)) {
        errors.push('Valid email is required');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

function validateSubscription(subscriptionData) {
    const errors = [];

    if (!subscriptionData.customerID) {
        errors.push('Customer ID is required');
    }

    if (!subscriptionData.creditsSelected || subscriptionData.creditsSelected <= 0) {
        errors.push('Credits must be greater than 0');
    }

    if (!subscriptionData.amountPaid || subscriptionData.amountPaid <= 0) {
        errors.push('Amount paid must be greater than 0');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

function validateVendor(vendorData) {
    const errors = [];

    if (!vendorData.name || vendorData.name.trim().length === 0) {
        errors.push('Vendor name is required');
    }

    if (!vendorData.contactEmail || !isValidEmail(vendorData.contactEmail)) {
        errors.push('Valid contact email is required');
    }

    return {
        isValid: errors.length === 0,
        errors
    };
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

module.exports = {
    validateCustomer,
    validateSubscription,
    validateVendor
};
