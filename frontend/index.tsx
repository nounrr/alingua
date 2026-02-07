
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { I18nProvider } from './i18n/I18nProvider';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </React.StrictMode>
);

// Service worker registration (PWA support + auto-update)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swUrl = new URL('sw.js', import.meta.url).href;
    navigator.serviceWorker.register(swUrl).then(registration => {
      console.log('SW registered:', registration.scope);

      // Listen for updates
      registration.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        if (!newWorker) return;
        newWorker.addEventListener('statechange', () => {
          if (newWorker.state === 'installed') {
            // New content is available — notify and optionally reload
            if (navigator.serviceWorker.controller) {
              // There's an active SW, so new one will take over after skipWaiting
              newWorker.postMessage({ type: 'SKIP_WAITING' });
            }
          }
        });
      });

      // When the new SW activates, reload to use the new version
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }).catch(err => console.warn('SW registration failed:', err));
  });
}

// Early capture for beforeinstallprompt to avoid missing the event
window.addEventListener('beforeinstallprompt', (e: Event) => {
  try {
    // Prevent automatic prompt and store it globally for later use
    (e as any).preventDefault && (e as any).preventDefault();
    (window as any).__deferredPWAInstall = e;
    (window as any).__hasBeforeInstallPrompt = true;
    console.log('Captured beforeinstallprompt early');
  } catch (err) {
    console.warn('Failed to capture beforeinstallprompt early', err);
  }
});
