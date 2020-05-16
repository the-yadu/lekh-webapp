import axios from 'axios';
import { userStore } from '../stores/user';

let token = process.browser ? localStorage.getItem('jwt') : null;
export const api = axios.create({
    baseURL: process.env.SAPPER_APP_API_BASE_URL,
    headers: {
        ...(process.browser && localStorage.getItem('jwt') && { Authorization: `Bearer ${token}` })
    },
    // timeout: 30000
});

userStore.subscribe(val => {
    if (val && process.browser) {
        token = localStorage.getItem('jwt');
        if (token) {
            api.defaults.headers.common['Authorization'] = "Bearer " + token;
        }
    }
})