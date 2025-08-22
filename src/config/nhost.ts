import { NhostClient } from '@nhost/nhost-js';

export const nhost = new NhostClient({
  subdomain: import.meta.env.VITE_NHOST_SUBDOMAIN || 'demo',
  region: import.meta.env.VITE_NHOST_REGION || 'us-east-1',
});