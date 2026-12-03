import React from "react";
import { createRoot } from "react-dom/client";
// Styling layers, in this order: Bootstrap -> fonts -> GTA VI theme (must load
// after Bootstrap to override it) -> app-specific additions
import "bootstrap/dist/css/bootstrap.min.css";
import "@fontsource/bebas-neue";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "./gta-vi-theme.css";
import "./App.css";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
