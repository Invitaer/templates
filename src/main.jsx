import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './index.css';
import App from './App.jsx';

// The invitation is edited from the dashboard and the page is reloaded after
// each save, so nothing is kept in the query cache.
const queryClient = new QueryClient({
  defaultOptions: { queries: { gcTime: 0, staleTime: 0, retry: false } },
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
