import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryProvider } from "./app/providers/QueryProvider";
import App from "./App.jsx";
import { initializeAuthToken } from "./shared/api/authInit";
import "./styles.css";

(async () => {
  try {
    await initializeAuthToken();
  } catch (e) {
    console.error("Critical authentication failure:", e);
  }

  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <BrowserRouter>
        <QueryProvider>
          <App />
        </QueryProvider>
      </BrowserRouter>
    </React.StrictMode>,
  );
})();
