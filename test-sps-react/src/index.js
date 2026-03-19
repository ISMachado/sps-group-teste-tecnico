import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import router from "./routes";
import { AuthProvider } from "./contexts/AuthContext";
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <AuthProvider>
      <Toaster position="top-right" toastOptions={{ className: 'toast-custom', duration: 4000 }} />
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);
