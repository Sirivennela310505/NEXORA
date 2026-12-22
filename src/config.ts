// Uses relative path in dev (proxied via vite.config.ts to http://127.0.0.1:8000)
// or explicit VITE_API_URL in production deployments.
export const API_URL: string = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || '';
