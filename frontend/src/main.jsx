import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import axios from 'axios'
import './index.css'
import App from './App.jsx'

// Clear token immediately if it's already expired
function clearExpiredTokens() {
  for (const key of ['token', 'mentorToken']) {
    const token = localStorage.getItem(key);
    if (!token) continue;
    try {
      const { exp } = JSON.parse(atob(token.split('.')[1]));
      if (exp * 1000 < Date.now()) localStorage.removeItem(key);
    } catch {
      localStorage.removeItem(key);
    }
  }
}

clearExpiredTokens();

// Redirect to login on any 401 response
axios.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('mentorToken');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
