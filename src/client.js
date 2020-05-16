import * as sapper from '@sapper/app';
import { googleAnalytics } from './helpers/ga.js';


sapper.start({
	target: document.querySelector('#sapper')
});

// Here is my Google Analytics script that only get set if I have a TRACKING_ID environment variable set at build time.
if (process.env.SAPPER_APP_TRACKING_ID) googleAnalytics(process.env.SAPPER_APP_TRACKING_ID);
