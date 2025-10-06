import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { TitleProvider } from "./context/TitleContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <TitleProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </TitleProvider>
  </React.StrictMode>
);
