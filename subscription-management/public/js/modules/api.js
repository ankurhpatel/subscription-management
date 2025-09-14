/* Simple fetch wrapper */
const API = {
    baseURL: '/api',

    async request(endpoint, options = {}) {
        const res = await fetch(this.baseURL + endpoint, {
            headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
            ...options
        });
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        return res.json();
    },

    get(endpoint) { return this.request(endpoint); },
    post(endpoint, data) {
        return this.request(endpoint, { method: 'POST', body: JSON.stringify(data) });
    }
};

export default API;
