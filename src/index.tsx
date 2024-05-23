import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// eslint-disable-next-line import/no-extraneous-dependencies
import * as Sentry from '@sentry/browser';
import reportWebVitals from './reportWebVitals';
import Root from './Root';

if (import.meta.env.VITE_GLITCHTIP_DSN)
  Sentry.init({ dsn: import.meta.env.VITE_GLITCHTIP_DSN });

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);

reportWebVitals();
