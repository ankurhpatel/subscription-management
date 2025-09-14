import API from './api.js';

const SubscriptionModule = {
    init() {
        // do any startup logic you need
        console.log('SubscriptionModule initialised');
    },

    async add(formEvent) {
        formEvent.preventDefault();

        const data = {
            customerID: formEvent.target.customerID.value,
            serviceName: formEvent.target.serviceName.value,
            classification: formEvent.target.classification.value,
            vendorID: formEvent.target.vendorID.value,
            vendorServiceName: formEvent.target.vendorService.value,
            startDate: formEvent.target.startDate.value,
            creditsSelected: +formEvent.target.credits.value,
            amountPaid: +formEvent.target.amountPaid.value,
            status: formEvent.target.status.value,
            notes: formEvent.target.notes.value
        };

        await API.post('/subscriptions', data);
        alert('Subscription created!');
        formEvent.target.reset();
    }
};

export default SubscriptionModule;
