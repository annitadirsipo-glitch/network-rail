import React from 'react';
import ReactDOM from 'react-dom/client';
import "bootstrap/dist/css/bootstrap.min.css";
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom';
import { DocumentProvider } from './Components/DocumentViewPage/DocumentContext';
import ScrollToTop from './Components/ScrollToTop/ScrollToTop';

import { MsalProvider } from "@azure/msal-react";
import { msalInstance } from "./auth";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <MsalProvider instance={msalInstance}>
      <DocumentProvider>
        <BrowserRouter>
          <ScrollToTop />
          <App />
        </BrowserRouter>
      </DocumentProvider>
    </MsalProvider>
  </React.StrictMode>
);

reportWebVitals();