import React from "react";
import ReactDOM from "react-dom/client";
import { darkTheme } from "./styles/theme.css";
import "./styles/global.css";
import { App } from "./App";

document.body.classList.add(darkTheme);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
