import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/cormorant-garamond/cyrillic-500.css';
import '@fontsource/cormorant-garamond/cyrillic-600.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import '@fontsource/manrope/cyrillic-400.css';
import '@fontsource/manrope/cyrillic-600.css';
import '@fontsource/manrope/cyrillic-700.css';
import '@fontsource/manrope/latin-400.css';
import '@fontsource/manrope/latin-600.css';
import '@fontsource/manrope/latin-700.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/layout.css';
import '../styles/bento.css';
import '../styles/components.css';
import '../styles/crm.css';
import '../styles/crmapp.css';
import { CrmProvider } from '../crm/CrmContext';
import { Crm16Provider } from '../crm16/Crm16Context';
import CrmApp from './CrmApp';

/** Окремий застосунок ART CRM 16 (демо). Публічний сайт не імпортується й не змінюється. */
createRoot(document.getElementById('root')!).render(
  <StrictMode><CrmProvider><Crm16Provider><CrmApp /></Crm16Provider></CrmProvider></StrictMode>,
);
