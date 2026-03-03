import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { DashboardProvider } from "./context/DashboardContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <DashboardProvider>
      <App />
    </DashboardProvider>
  </BrowserRouter>
);