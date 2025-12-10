import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useBalance } from "../context/BalanceContext";
import LogoutButton from "../components/LogoutButton";


export default function DashboardPage() {
  const { balance } = useBalance();
  const fakePortfolioValue = 11250;
  const fakeReturn = ((fakePortfolioValue - balance) / balance) * 100;
  const fakePositionsCount = 2;

  const [cash, setCash] = useState(null);
  const [portfolioValue, setPortfolioValue] = useState(null); // for future use
  const [loading, setLoading] = useState(true);

  const formatCurrency = (v) =>
    v?.toLocaleString("en-US", { style: "currency", currency: "USD" });

  
  useEffect(() => {
    // Fetch user data from api endpoint
    async function fetchUser() {
      try {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:5001/api/user/me", {
          headers: { Authorization: `Bearer ${token}`}
        });

        const data = await res.json();

        if(res.ok) {
          setCash(data.cashBalance);
          setPortfolioValue(data.portfolioValue || data.cashBalance);
        } else {
          console.error("Failed to load user: " , data.message);
        }
      } catch (err) {
        console.error("Dashboard fetch error: ", err);
      }

      setLoading(false);
    }

    fetchUser();
  }, []);

  // Show loading 
  if(loading) return <div>Loading...</div>;

  const totalReturn =
    portfolioValue && cash
      ? ((portfolioValue - cash) / cash) * 100
      : 0;

  return (
    <div className="portfolio">
      <div className="header">
        <h1>Dashboard</h1>
       
        <div className="summary">
          <span>Practice stock trading with virtual cash.</span>
           <LogoutButton /> 
        </div>
      </div>

      <div className="card" style={{ padding: 20, marginBottom: 16 }}>
        <h2 style={{ marginTop: 0, marginBottom: 16, fontSize: 18 }}>
          Account Snapshot
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 16,
          }}
        >
          <div className="summary-card">
            <div className="summary-label">Cash</div>
            <div className="summary-value">{formatCurrency(cash)}</div>
          </div>

          <div className="summary-card">
            <div className="summary-label">Portfolio value</div>
            <div className="summary-value">
              {formatCurrency(portfolioValue)}
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-label">Total return</div>
            <div
              className="summary-value"
              style={{ color: fakeReturn >= 0 ? "var(--green)" : "var(--red)" }}
            >
              {totalReturn >= 0 ? "+" : ""}
              {totalReturn.toFixed(2)}%
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-label">Positions</div>
            <div className="summary-value">{fakePositionsCount}</div>
          </div>
        </div>
      </div>

      <div className="card" style={{ padding: 20 }}>
        <h2 style={{ marginTop: 0, marginBottom: 10, fontSize: 18 }}>
          Quick Actions
        </h2>
        <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 16 }}>
          Start trading or view your current holdings
        </p>
        <div style={{ display: "flex", gap: 12 }}>
          <Link to="/buy" style={{ flex: 1 }}>
            <button className="btn" style={{ width: "100%", padding: "12px" }}>
              Buy Stocks
            </button>
          </Link>
          <Link to="/portfolio" style={{ flex: 1 }}>
            <button className="btn" style={{ width: "100%", padding: "12px" }}>
              View Portfolio
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
