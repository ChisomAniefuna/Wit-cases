import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource/big-shoulders-display/700';
import '@fontsource/big-shoulders-display/800';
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
