import React, { createContext, useState, useContext, useEffect } from "react";

const PortfolioContext = createContext();

const defaultPositions = [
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

export function PortfolioProvider({ children }) {
  const [positions, setPositions] = useState(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem("userPortfolio");
    return saved ? JSON.parse(saved) : defaultPositions;
  });

  const [transactions, setTransactions] = useState(() => {
    // Load transaction history from localStorage
    const saved = localStorage.getItem("userTransactions");
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever positions change
  useEffect(() => {
    localStorage.setItem("userPortfolio", JSON.stringify(positions));
  }, [positions]);

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem("userTransactions", JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (type, symbol, qty, price) => {
    const transaction = {
      id: Date.now(),
      type, // 'buy' or 'sell'
      symbol,
      qty,
      price,
      total: qty * price,
      timestamp: new Date().toISOString(),
    };
    setTransactions([...transactions, transaction]);
  };

  return (
    <PortfolioContext.Provider value={{ positions, setPositions, transactions, addTransaction }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within PortfolioProvider");
  }
  return context;
}
