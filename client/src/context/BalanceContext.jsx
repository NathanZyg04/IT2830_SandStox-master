import React, { createContext, useState, useContext, useEffect } from "react";

const BalanceContext = createContext();

export function BalanceProvider({ children }) {
  const [balance, setBalance] = useState(() => {
    // Load from localStorage on init
    const saved = localStorage.getItem("userBalance");
    return saved ? parseFloat(saved) : 10000;
  });

  // Save to localStorage whenever balance changes
  useEffect(() => {
    localStorage.setItem("userBalance", balance.toString());
  }, [balance]);

  return (
    <BalanceContext.Provider value={{ balance, setBalance }}>
      {children}
    </BalanceContext.Provider>
  );
}

export function useBalance() {
  const context = useContext(BalanceContext);
  if (!context) {
    throw new Error("useBalance must be used within BalanceProvider");
  }
  return context;
}
