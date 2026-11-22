import { ClerkProvider } from '@clerk/react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { dark } from '@clerk/themes'
import { Provider } from 'react-redux'
import { store } from './redux/store.js'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

if (!PUBLISHABLE_KEY) {
  throw new Error('Add VITE_CLERK_PUBLISHABLE_KEY to .env.local')
}

createRoot(document.getElementById('root')).render(
  <ClerkProvider
  publishableKey={PUBLISHABLE_KEY}
  afterSignOutUrl="/"
  localization={{
    signIn: {
      start: {
        title: 'Sign In to NailedIt AI',
        subtitle: 'Continue your AI Interview Journey',
      },
    },
  }}
  appearance={{
    baseTheme: dark,
    options: {
      socialButtonsPlacement: 'top',
      socialButtonsVariant: 'blockButton',
    },
    variables: {
      colorPrimary: '#7C5CFF',
      colorBackground: '#141416',
      colorForeground: '#FFFFFF',
      colorMutedForeground: '#9CA3AF',
      colorInput: '#1E1E22',
      colorInputForeground: '#FFFFFF',
      colorModalBackdrop: 'rgba(0, 0, 0, 0.6)',
      // older names, kept as a fallback
      colorText: '#FFFFFF',
      colorTextSecondary: '#9CA3AF',
      colorInputBackground: '#1E1E22',
      colorInputText: '#FFFFFF',
      borderRadius: '0.75rem',
    },
    elements: {
      modalBackdrop: { alignItems: 'center', backdropFilter: 'blur(8px)' },
      card: {
        border: '1px solid rgba(255,255,255,0.08)',
        boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
        borderRadius: '1.25rem',
      },
      headerTitle: { color: '#FFFFFF', fontWeight: 800, fontSize: '22px' },
      header: { marginBottom: '-0.2rem',  marginTop: '0.6rem' },
      headerSubtitle: { color: '#9CA3AF',fontSize: '11px' },
      formFieldLabel: { color: '#E5E7EB' },
      dividerText: { color: '#9CA3AF' },
      dividerLine: { background: 'rgba(255,255,255,0.1)' },
      footerActionText: { color: '#9CA3AF' },
      footerActionLink: { color: '#A18BFF' },
      socialButtonsBlockButton: {
        background: '#1E1E22',
        color: '#FFFFFF',
        border: '1px solid rgba(255,255,255,0.08)',
        '&:hover': { background: '#26262B' },
      },
      formFieldInput: {
        background: '#1E1E22',
        color: '#FFFFFF',
        border: '1px solid rgba(255,255,255,0.08)',
        '&::placeholder': { color: '#6B7280' },
        '&:focus': {
          borderColor: '#7C5CFF',
          boxShadow: '0 0 0 3px rgba(124,92,255,0.25)',
        },
      },
      formButtonPrimary: {
        textTransform: 'none',
        fontWeight: 600,
        background: 'linear-gradient(135deg, #7C5CFF, #5B3BE0)',
        boxShadow: '0 8px 24px rgba(124,92,255,0.35)',
        '&:hover, &:focus, &:active': {
          background: 'linear-gradient(135deg, #8B6EFF, #6A4CEB)',
        },
      },
    },
  }}
>
      <BrowserRouter>
      <Provider store={store}>
    <App />
    </Provider>
      </BrowserRouter>
    </ClerkProvider>
)
