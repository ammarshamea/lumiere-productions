import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/site.css';
import App from './App.jsx';
import { LangProvider } from './i18n.jsx';
import { boot } from './lib/draft.js';

boot(() => {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <LangProvider>
        <App />
      </LangProvider>
    </StrictMode>
  );
});
