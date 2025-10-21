import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { SidebarProvider } from './components/SidebarContext'
import AppWithTranslation from './components/AppWithTranslation'
import './utils/i18n'
import './index.css'
import ErrorBoundary from './components/ErrorBoundary'
import { NotificationProvider } from './context/NotificationContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <BrowserRouter>
          <SidebarProvider>
            <NotificationProvider>
              <AppWithTranslation />
            </NotificationProvider>
          </SidebarProvider>
        </BrowserRouter>
      </ErrorBoundary>
    </QueryClientProvider>
  </React.StrictMode>
)
