import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { applyLite } from "./lib/performance.js";

applyLite(); // KIRA_PERF_V1: antes do primeiro desenho

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Service worker: registrado no index.html (KIRA_ANDROID_APP_V1).
