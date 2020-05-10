import axios from 'axios';

export const api = axios.create({
    baseURL: process.env.SAPPER_APP_API_BASE_URL,
    // timeout: 30000
});