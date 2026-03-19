import React from "react";
import { useAuth } from "../contexts/AuthContext";

function Layout({ children }) {
  const { user, signOut } = useAuth();

  return (
    <div className="app-layout">
      <nav className="navbar">
        <a href="/" className="navbar-brand">
          <span>SPS</span> Group
        </a>
        {user && (
          <div className="navbar-user">
            <span className="navbar-user-name">Olá, {user.name}</span>
            <button className="btn btn-ghost btn-sm" onClick={signOut}>
              Sair
            </button>
          </div>
        )}
      </nav>
      <main className="main-content">{children}</main>
    </div>
  );
}

export default Layout;
