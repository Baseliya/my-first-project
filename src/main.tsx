import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import '@fontsource/cormorant-garamond/cyrillic-500.css';
import '@fontsource/cormorant-garamond/cyrillic-600.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/cyrillic-600.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';
import './styles/bento.css';
import './styles/components.css';
import App from './App';
import { MotionProvider } from './hooks/useMotion';
import { CrmProvider } from './crm/CrmContext';
import { Crm16Provider } from './crm16/Crm16Context';
import { GamesProvider } from './lab/GamesContext';
import './styles/crm.css';
import './styles/lab.css';

// VITE_MEMORY_ROUTER=1 — для вбудованого перегляду (Artifact), де адресний рядок недоступний.
const Router = import.meta.env.VITE_MEMORY_ROUTER ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <MotionProvider>
        <CrmProvider><Crm16Provider><GamesProvider><App /></GamesProvider></Crm16Provider></CrmProvider>
      </MotionProvider>
    </Router>
  </StrictMode>,
);
