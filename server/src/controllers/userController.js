import User from "../models/User.js";

// server/src/controllers/userController.js

export const getPortfolio = async (req, res) => {
  try {
    const userId = req.user.userId; // from JWT

    // Placeholder logic
    res.json({
      message: "getPortfolio endpoint hit",
      userId,
      portfolio: []
    });

  } catch (err) {
    console.error("getPortfolio error:", err);
    res.status(500).json({ message: "Server error fetching portfolio" });
  }
};

export const getTransactions = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Placeholder logic
    res.json({
      message: "getTransactions endpoint hit",
      userId,
      transactions: []
    });

  } catch (err) {
    console.error("getTransactions error:", err);
    res.status(500).json({ message: "Server error fetching transaction history" });
  }
};


export const getUserInfo = async (req, res) => {
  try {
    const userId = req.user.userId; // extracted from JWT in authMiddleware

    const user = await User.findById(userId).select("cashBalance startingBalance");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error("getUserInfo error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
