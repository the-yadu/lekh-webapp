import { writable } from 'svelte/store';
let initialValue = null
if (process.browser) {
    if (localStorage.user) {
        initialValue = JSON.parse(localStorage.user);
    }
}
export const userStore = writable(initialValue);