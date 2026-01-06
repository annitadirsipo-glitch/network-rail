import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

import App from "./App";
import reportWebVitals from "./reportWebVitals";

import { BrowserRouter } from "react-router-dom";
import ScrollToTop from "./Components/ScrollToTop/ScrollToTop";

import { DocumentProvider } from "./Components/DocumentViewPage/DocumentContext";
import { UserCapabilitiesProvider } from "./auth.capabilities";

import { MsalProvider } from "@azure/msal-react";
import { msalInstance } from "./auth";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <MsalProvider instance={msalInstance}>
      <UserCapabilitiesProvider>
        <DocumentProvider>
          <BrowserRouter>
            <ScrollToTop />
            <App />
          </BrowserRouter>
        </DocumentProvider>
      </UserCapabilitiesProvider>
    </MsalProvider>
  </React.StrictMode>
);

reportWebVitals();
