import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";

import { HotelProvider } from "./context/HotelContext";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <HotelProvider>
        <App />

        <Toaster
          position="top-right"
          richColors
          closeButton
        />
      </HotelProvider>
    </BrowserRouter>
  </StrictMode>
);