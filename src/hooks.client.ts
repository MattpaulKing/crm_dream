import { dev } from '$app/env';
import { handleErrorWithSentry } from '@sentry/sveltekit';
import * as Sentry from '@sentry/sveltekit';

Sentry.init({
  dsn: 'https://8c47b364c4a2e676eee94dee46026b06@o4510659046932480.ingest.us.sentry.io/4510659048439808',

  tracesSampleRate: 1.0,

  // Enable logs to be sent to Sentry
  enableLogs: !dev,

  // Enable sending user PII (Personally Identifiable Information)
  // https://docs.sentry.io/platforms/javascript/guides/sveltekit/configuration/options/#sendDefaultPii
  sendDefaultPii: true
});

// If you have a custom error handler, pass it to `handleErrorWithSentry`
export const handleError = handleErrorWithSentry();
