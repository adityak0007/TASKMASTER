import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App';
import '@/index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error(
    "Failed to find the root element. Make sure your HTML has a <div id=\"root\"></div>."
  );
}

// Catch errors that happen outside React's render cycle (e.g. in event handlers,
// timers, or async code) so they don't fail silently in production.
window.addEventListener('error', (event) => {
  console.error('Uncaught error:', event.error);
});
window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);