import express from "express";
import axios from "axios";

const router = express.Router();

// Search/Get stock quote
router.get("/quote/:symbol", async (req, res) => {
  try {
    const { symbol } = req.params;
    const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`
    );

    const quote = response.data["Global Quote"];
    
    if (!quote || Object.keys(quote).length === 0) {
      return res.status(404).json({ error: "Stock symbol not found" });
    }

    res.json({
      symbol: quote["01. symbol"],
      price: parseFloat(quote["05. price"]),
      change: parseFloat(quote["09. change"]),
      changePercent: quote["10. change percent"],
      volume: quote["06. volume"],
      lastUpdated: quote["07. latest trading day"],
    });
  } catch (error) {
    console.error("Stock API Error:", error.message);
    res.status(500).json({ error: "Failed to fetch stock data" });
  }
});

// Search for stocks
router.get("/search/:query", async (req, res) => {
  try {
    const { query } = req.params;
    const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
    
    const response = await axios.get(
      `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${query}&apikey=${apiKey}`
    );

    const matches = response.data.bestMatches || [];
    
    res.json(
      matches.slice(0, 5).map((match) => ({
        symbol: match["1. symbol"],
        name: match["2. name"],
        type: match["3. type"],
        region: match["4. region"],
      }))
    );
  } catch (error) {
    console.error("Stock Search Error:", error.message);
    res.status(500).json({ error: "Failed to search stocks" });
  }
});

export default router;
