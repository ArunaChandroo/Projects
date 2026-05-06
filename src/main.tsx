import React from 'react';
import ReactDOM from 'react-dom/client';
import { ModusWcThemeProvider } from '@trimble-oss/moduswebcomponents-react';
import { defineCustomElements } from '@trimble-oss/moduswebcomponents/loader';
import App from './App';
import './index.css';

defineCustomElements();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ModusWcThemeProvider>
      <App />
    </ModusWcThemeProvider>
  </React.StrictMode>
);
