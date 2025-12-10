import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import { BalanceProvider } from "./context/BalanceContext";
import { PortfolioProvider } from "./context/PortfolioContext";
import DashboardPage from "./pages/DashboardPage";
import PortfolioPage from "./pages/PortfolioPage";
import BuyPage from "./pages/BuyPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ProtectedRoute from "./components/ProtectedRoute";


import "./App.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">SandStox</div>
      <div className="nav-links">
        <NavLink
          to="/"
          end
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/buy"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Buy
        </NavLink>
        <NavLink
          to="/portfolio"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Portfolio
        </NavLink>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BalanceProvider>
      <PortfolioProvider>
        <div className="App">
          <Navbar />
          <Routes>

          
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />


            <Route path="/" element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } />

            <Route path="/buy" element={
                <ProtectedRoute>
                  <BuyPage />
                </ProtectedRoute>
              } />

            

            <Route path="/portfolio" element={
                <ProtectedRoute>
                  <PortfolioPage />
                </ProtectedRoute>
              } />

          </Routes>
        </div>
      </PortfolioProvider>
    </BalanceProvider>
  );
}

export default App;
