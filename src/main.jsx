import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Console Warning for curious users
console.log(
  '%c Stop! ',
  'color: white; background-color: red; font-size: 50px; font-weight: bold; padding: 10px; border-radius: 5px;'
);
console.log(
  '%c⚠ This is a browser feature intended for developers. ⚠\nIf someone told you to copy-paste something here to enable a feature, it is a scam.',
  'font-size: 20px; color: yellow; font-family: monospace;'
);
console.log(
  '%cCode by Caner Dedeoğlu',
  'font-size: 16px; color: #a78bfa; font-family: sans-serif; font-weight: bold;'
);

// Disable Right Click
document.addEventListener('contextmenu', (event) => event.preventDefault());

// Disable Keyboard Shortcuts (F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U)
document.addEventListener('keydown', (event) => {
  if (
    event.key === 'F12' ||
    (event.ctrlKey && event.shiftKey && (event.key === 'I' || event.key === 'J')) ||
    (event.ctrlKey && event.key === 'u')
  ) {
    event.preventDefault();
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
