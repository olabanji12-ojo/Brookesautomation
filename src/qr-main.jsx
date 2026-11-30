import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import QrApp from './QrApp.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QrApp />
  </React.StrictMode>
);
