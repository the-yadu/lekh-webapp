import axios from 'axios';

const token = process.browser ? localStorage.getItem('jwt') : null;
export const api = axios.create({
    baseURL: process.env.SAPPER_APP_API_BASE_URL,
    headers: {
        ...(process.browser && localStorage.getItem('jwt') && { Authorization: `Bearer ${token}` })
    },
    // timeout: 30000
});