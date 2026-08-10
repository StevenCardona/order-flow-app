import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { QueryClientSettings } from './lib/apis/QueryProvider.tsx';
import { Toaster } from '@/components/ui/sonner';
import { NuqsAdapter } from 'nuqs/adapters/react-router/v7';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={QueryClientSettings}>
      <TooltipProvider>
        <NuqsAdapter>
          <App />
          <Toaster />
        </NuqsAdapter>
      </TooltipProvider>
    </QueryClientProvider>
  </StrictMode>,
);
