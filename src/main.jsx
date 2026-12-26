import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { loadCmsContent } from './config/cmsContent';
import './styles/variables.css';
import './styles/typography.css';
import './styles/global.css';
import './styles/animations.css';
import './styles/responsive.css';

await loadCmsContent();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
