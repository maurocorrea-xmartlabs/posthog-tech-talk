import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { PostHogProvider } from 'posthog-js/react';
import { App } from './App';
import { initAnalytics } from './analytics/posthog';
import './styles.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('No se encontró el elemento #root en index.html');
}

// Devuelve undefined si no hay key: la app renderiza igual, sin trackear.
const posthogClient = initAnalytics();

const app = <App />;

createRoot(rootElement).render(
  <StrictMode>
    {posthogClient ? (
      <PostHogProvider client={posthogClient}>{app}</PostHogProvider>
    ) : (
      app
    )}
  </StrictMode>
);
