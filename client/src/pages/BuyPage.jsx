import React, { useState } from "react";
import { useBalance } from "../context/BalanceContext";
import { usePortfolio } from "../context/PortfolioContext";

export default function BuyPage() {
  const { balance, setBalance } = useBalance();
  const { positions, setPositions, addTransaction } = usePortfolio();
  const [searchSymbol, setSearchSymbol] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const formatCurrency = (v) =>
    v.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const handleSearch = async (e) => {
    e.preventDefault();
    if (searchSymbol.trim()) {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(
          `http://localhost:5000/api/stocks/quote/${searchSymbol.toUpperCase()}`
        );
        
        if (!response.ok) {
          throw new Error("Stock not found");
        }
        
        const data = await response.json();
        setSearchResults({
          symbol: data.symbol,
          name: `${data.symbol} Company`, // You can enhance this with company name API
          price: data.price,
          change: data.change,
          changePercent: data.changePercent,
        });
      } catch (err) {
        setError(err.message || "Failed to fetch stock data");
        setSearchResults(null);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleBuy = () => {
    if (searchResults) {
      const totalCost = searchResults.price * quantity;
      if (totalCost > balance) {
        alert("Insufficient balance to buy these shares!");
        return;
      }
      setBalance(prevBalance => prevBalance - totalCost);
      
      // Record transaction
      addTransaction('buy', searchResults.symbol, quantity, searchResults.price);
      
      // Update portfolio positions
      setPositions(prevPositions => {
        const existingPosition = prevPositions.find(p => p.symbol === searchResults.symbol);
        if (existingPosition) {
          // Add to existing position
          return prevPositions.map(p =>
            p.symbol === searchResults.symbol
              ? { ...p, qty: p.qty + quantity }
              : p
          );
        } else {
          // Create new position
          return [
            ...prevPositions,
            {
              symbol: searchResults.symbol,
              name: searchResults.symbol,
              qty: quantity,
              pricePaid: searchResults.price,
              lastPrice: searchResults.price,
              daysChange: 0,
            },
          ];
        }
      });
      
      alert(
        `Buy confirmed!\n\n${quantity} shares of ${searchResults.symbol}\nCost: ${formatCurrency(totalCost)}`
      );
      // Reset form
      setSearchSymbol("");
      setQuantity(1);
      setSearchResults(null);
    }
  };

  return (
    <div className="portfolio">
      <div className="header">
        <h1>Buy Stocks</h1>
        <div className="summary">
          <span>Search for stocks and place buy orders</span>
        </div>
      </div>

      <div className="card" style={{ padding: 20 }}>
        <h2 style={{ marginTop: 0, marginBottom: 16, fontSize: 18 }}>
          Search for a Stock
        </h2>
        <form onSubmit={handleSearch}>
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            <input
              type="text"
              placeholder="Enter stock symbol (e.g., AAPL, TSLA, MSFT)"
              value={searchSymbol}
              onChange={(e) => setSearchSymbol(e.target.value)}
              style={{
                flex: 1,
                padding: "12px 16px",
                border: "1px solid var(--border)",
                borderRadius: 4,
                fontSize: 16,
              }}
            />
            <button type="submit" className="btn" disabled={loading}>
              {loading ? "Searching..." : "Search"}
            </button>
          </div>
        </form>

        {error && (
          <div
            style={{
              padding: 16,
              backgroundColor: "#fee",
              border: "1px solid #fcc",
              borderRadius: 4,
              color: "#c00",
              marginBottom: 16,
            }}
          >
            {error}
          </div>
        )}

        {searchResults && (
          <div
            style={{
              padding: 20,
              backgroundColor: "var(--background)",
              borderRadius: 8,
              border: "1px solid var(--border)",
            }}
          >
            <div style={{ marginBottom: 20 }}>
              <h3 style={{ margin: 0, fontSize: 24, fontWeight: "bold" }}>
                {searchResults.symbol}
              </h3>
              <p
                style={{
                  margin: "4px 0 12px 0",
                  fontSize: 14,
                  color: "var(--muted)",
                }}
              >
                {searchResults.name}
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                <span style={{ fontSize: 28, fontWeight: "bold" }}>
                  {formatCurrency(searchResults.price)}
                </span>
                <span
                  style={{
                    fontSize: 16,
                    color:
                      searchResults.change >= 0 ? "var(--green)" : "var(--red)",
                  }}
                >
                  {searchResults.change >= 0 ? "+" : ""}
                  {searchResults.change.toFixed(2)}%
                </span>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: 12,
                alignItems: "flex-end",
                paddingTop: 20,
                borderTop: "1px solid var(--border)",
              }}
            >
              <div style={{ flex: 1 }}>
                <label
                  htmlFor="quantity"
                  style={{
                    display: "block",
                    fontSize: 14,
                    marginBottom: 8,
                    fontWeight: 500,
                  }}
                >
                  Quantity
                </label>
                <input
                  id="quantity"
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "1px solid var(--border)",
                    borderRadius: 4,
                    fontSize: 16,
                  }}
                />
              </div>
              <button
                type="button"
                onClick={handleBuy}
                className="btn"
                style={{ padding: "12px 24px", fontSize: 16 }}
              >
                Buy for {formatCurrency(searchResults.price * quantity)}
              </button>
            </div>
          </div>
        )}

        {!searchResults && !loading && (
          <div
            style={{
              textAlign: "center",
              padding: 40,
              color: "var(--muted)",
            }}
          >
            <p>Enter a stock symbol above to get started</p>
          </div>
        )}
      </div>
    </div>
  );
}
