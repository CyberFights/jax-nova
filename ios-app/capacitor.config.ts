import type { CapacitorConfig } from '@capacitor/cli';

// Jax Nova — iOS app (v1.0.0).
// The chat/brain/voice APIs live on the Node server (server/server.js),
// so the app loads the deployed Railway server by default (verified live
// 2026-11-28: /api/health ok, locked:true). www/ is still bundled as the
// webDir fallback. To point at a different server, set JAX_SERVER_URL
// before `npx cap sync ios` (the macOS workflow takes it as an input);
// set it to an empty string is not supported — override in this file.
const serverUrl =
  process.env.JAX_SERVER_URL?.trim() ||
  'https://jax-nova-production.up.railway.app/';

const config: CapacitorConfig = {
  appId: 'com.cyberfights.jaxnova',
  appName: 'Jax Nova',
  webDir: 'www',
  backgroundColor: '#050a12',
  ...(serverUrl ? { server: { url: serverUrl, cleartext: false } } : {}),
  ios: { contentInset: 'automatic' },
};
export default config;
