import { dev } from '$app/env';
import * as Sentry from '@sentry/sveltekit';

Sentry.init({
  dsn: 'https://8c47b364c4a2e676eee94dee46026b06@o4510659046932480.ingest.us.sentry.io/4510659048439808',

  tracesSampleRate: 1.0,

  // Enable logs to be sent to Sentry
  enableLogs: !dev

  // uncomment the line below to enable Spotlight (https://spotlightjs.com)
  // spotlight: import.meta.env.DEV,
});
