import React, { useMemo, useState } from "react";
import { useBalance } from "../context/BalanceContext";
import { usePortfolio } from "../context/PortfolioContext";

const mockPositions = [
  {
    symbol: "AAPL",
    name: "Apple",
    qty: 10,
    pricePaid: 170.5,
    lastPrice: 185.2,
    daysChange: 2.1,
  },
  {
    symbol: "MSFT",
    name: "Microsoft",
    qty: 5,
    pricePaid: 310.0,
    lastPrice: 299.0,
    daysChange: -1.7,
  },
];

export default function PortfolioPage() {
  const { balance, setBalance } = useBalance();
  const { positions, setPositions, addTransaction } = usePortfolio();
  const [showSellModal, setShowSellModal] = useState(false);
  const [selectedStock, setSelectedStock] = useState(null);
  const [sellQuantity, setSellQuantity] = useState(1);

  const positionsWithPL = useMemo(
    () =>
      positions.map((p) => {
        const marketValue = p.lastPrice * p.qty;
        const costBasis = p.pricePaid * p.qty;
        const pl = marketValue - costBasis;
        const plPercent = (pl / costBasis) * 100;
        return { ...p, marketValue, costBasis, pl, plPercent };
      }),
    [positions]
  );

  const totalPositions = positionsWithPL.length;

  const formatCurrency = (value) =>
    value.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const handleSellClick = (position) => {
    setSelectedStock(position);
    setSellQuantity(1);
    setShowSellModal(true);
  };

  const handleSellConfirm = () => {
    if (selectedStock && sellQuantity > 0 && sellQuantity <= selectedStock.qty) {
      const totalValue = selectedStock.lastPrice * sellQuantity;
      
      // Update balance
      setBalance(prevBalance => prevBalance + totalValue);
      
      // Record transaction
      addTransaction('sell', selectedStock.symbol, sellQuantity, selectedStock.lastPrice);
      
      // Update positions
      setPositions(prevPositions =>
        prevPositions
          .map(p => {
            if (p.symbol === selectedStock.symbol) {
              return { ...p, qty: p.qty - sellQuantity };
            }
            return p;
          })
          .filter(p => p.qty > 0) // Remove positions with 0 qty
      );

      alert(
        `Sale confirmed!\n\n${sellQuantity} shares of ${selectedStock.symbol}\nProceeds: ${formatCurrency(totalValue)}`
      );
      setShowSellModal(false);
    }
  };

  const handleCloseSellModal = () => {
    setShowSellModal(false);
    setSelectedStock(null);
    setSellQuantity(1);
  };

  return (
    <div className="portfolio">
      <div className="header">
        <h1>Portfolio</h1>
        <div className="summary">
          <span>Balance: {formatCurrency(balance)}</span>
          <span style={{ marginLeft: 24 }}>Total positions: {totalPositions}</span>
        </div>
      </div>

      <div className="card">
        <table className="table" role="table" aria-label="Stock portfolio">
          <thead>
            <tr>
              <th>Symbol</th>
              <th>Qty</th>
              <th>Price paid</th>
              <th>Last price</th>
              <th>Day&apos;s chg</th>
              <th>P/L</th>
              <th>P/L %</th>
              <th>Mkt value (USD)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {positionsWithPL.map((p) => {
              const plClass = p.pl >= 0 ? "pos" : "neg";
              const dayClass = p.daysChange >= 0 ? "pos" : "neg";

              return (
                <tr key={p.symbol}>
                  <td data-label="Symbol">
                    <div className="symbol">
                      <div className="badge">{p.symbol[0]}</div>
                      <span>{p.symbol}</span>
                    </div>
                  </td>
                  <td data-label="Qty">{p.qty}</td>
                  <td data-label="Price paid">{formatCurrency(p.pricePaid)}</td>
                  <td data-label="Last price">{formatCurrency(p.lastPrice)}</td>
                  <td data-label="Day's chg" className={dayClass}>
                    {p.daysChange > 0 ? "+" : ""}
                    {p.daysChange.toFixed(2)}%
                  </td>
                  <td data-label="P/L" className={plClass}>
                    {p.pl >= 0 ? "+" : ""}
                    {formatCurrency(p.pl)}
                  </td>
                  <td data-label="P/L %" className={plClass}>
                    {p.plPercent >= 0 ? "+" : ""}
                    {p.plPercent.toFixed(2)}%
                  </td>
                  <td data-label="Mkt value (USD)">
                    {formatCurrency(p.marketValue)}
                  </td>
                  <td data-label="Actions">
                    <div className="actions">
                      <button className="btn">Buy</button>
                      <button 
                        className="btn" 
                        onClick={() => handleSellClick(p)}
                      >
                        Sell
                      </button>
                      <button className="btn">Details</button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {positionsWithPL.length === 0 && (
              <tr>
                <td colSpan={9} style={{ textAlign: "center", padding: 24 }}>
                  No positions yet. Search a stock and place your first trade!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Sell Modal */}
      {showSellModal && selectedStock && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={handleCloseSellModal}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: 32,
              borderRadius: 8,
              maxWidth: 500,
              width: "90%",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.15)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h2 style={{ marginTop: 0, marginBottom: 16 }}>
              Sell {selectedStock.symbol}
            </h2>
            
            <div style={{ marginBottom: 20 }}>
              <p style={{ margin: "8px 0", color: "var(--muted)" }}>
                Current Price: <strong>{formatCurrency(selectedStock.lastPrice)}</strong>
              </p>
              <p style={{ margin: "8px 0", color: "var(--muted)" }}>
                Available Shares: <strong>{selectedStock.qty}</strong>
              </p>
            </div>

            <div style={{ marginBottom: 20 }}>
              <label
                htmlFor="sell-quantity"
                style={{
                  display: "block",
                  marginBottom: 8,
                  fontWeight: 500,
                }}
              >
                Quantity to Sell
              </label>
              <input
                id="sell-quantity"
                type="number"
                min="1"
                max={selectedStock.qty}
                value={sellQuantity}
                onChange={(e) =>
                  setSellQuantity(
                    Math.min(
                      Math.max(1, parseInt(e.target.value) || 1),
                      selectedStock.qty
                    )
                  )
                }
                style={{
                  width: "100%",
                  padding: "12px 16px",
                  border: "1px solid var(--border)",
                  borderRadius: 4,
                  fontSize: 16,
                }}
              />
            </div>

            <div
              style={{
                padding: 16,
                backgroundColor: "var(--background)",
                borderRadius: 4,
                marginBottom: 20,
              }}
            >
              <p style={{ margin: 0, fontSize: 14, color: "var(--muted)" }}>
                Total Sale Value
              </p>
              <p style={{ margin: "4px 0 0 0", fontSize: 24, fontWeight: "bold" }}>
                {formatCurrency(selectedStock.lastPrice * sellQuantity)}
              </p>
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <button
                onClick={handleCloseSellModal}
                className="btn"
                style={{
                  flex: 1,
                  backgroundColor: "var(--background)",
                  color: "var(--text)",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSellConfirm}
                className="btn"
                style={{ flex: 1 }}
              >
                Confirm Sale
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
