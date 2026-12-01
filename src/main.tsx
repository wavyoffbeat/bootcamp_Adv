import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Global styles first so component CSS modules can override them.
import './styles/global.css';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
