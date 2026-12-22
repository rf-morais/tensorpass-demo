import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import './vendor/scrollcraft.css';
import './vendor/scrollcraft.js';
import './styles.css';
import { aiConnectClient } from './config/tensorpass';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiConnectProvider client={aiConnectClient} locale="en">
      <App />
    </AiConnectProvider>
  </StrictMode>,
);
