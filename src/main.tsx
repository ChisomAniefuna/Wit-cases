import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';
import '@fontsource/playfair-display/600.css';
import './ui/theme.css';
import { AppRoutes } from './App';
import { initAnalytics } from './lib/analytics';
import { landingSource } from './lib/waitlist';

void initAnalytics();
landingSource();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  </StrictMode>,
);
