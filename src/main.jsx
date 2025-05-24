import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router';
import router from './routes/router.jsx';
import { ToastContainer } from 'react-toastify/unstyled';
import AuthProvider from './contexts/AuthProvider.jsx';
import ThemeProvider from './contexts/ThemeContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
        <ToastContainer autoClose={3500} theme="light"
          closeOnClick pauseOnFocusLoss draggable pauseOnHover='true' />
      </ThemeProvider>
    </AuthProvider>
  </StrictMode>
);
