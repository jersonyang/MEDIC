import React from "react";
import ReactDOM from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "leaflet/dist/leaflet.css";
import "./styles/global.css";
import "./styles/public.css";
import App from "./App";

if (import.meta.env.VITE_MEDIC_ANALYTICS === "true") {
  void import("@vercel/analytics").then(({ inject }) => inject());
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>,
);
