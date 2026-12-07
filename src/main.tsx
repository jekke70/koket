import {createRoot} from 'react-dom/client';
import {registerSW} from 'virtual:pwa-register';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary';
import {FirebaseAuthProvider} from './context/FirebaseAuthContext';
import {LanguageProvider} from './i18n';
import './index.css';

// Safely register PWA service worker without ever blocking app mount
try {
  registerSW({
    immediate: true,
    onRegisterError(error) {
      console.warn('Service worker registration skipped:', error);
    },
  });
} catch (error) {
  console.warn('Service worker initialization skipped:', error);
}

const rootEl = document.getElementById('root');
if (rootEl) {
  createRoot(rootEl).render(
    <ErrorBoundary>
      <LanguageProvider>
        <FirebaseAuthProvider>
          <App />
        </FirebaseAuthProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
