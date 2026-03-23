import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

// setupWorker registers a Service Worker in the browser that intercepts
// all matching requests. This only runs in development -- never in production.
export const worker = setupWorker(...handlers);
