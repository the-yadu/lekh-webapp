import { writable } from 'svelte/store';
import { theme } from '../helpers';

export const themeStore = writable(theme);