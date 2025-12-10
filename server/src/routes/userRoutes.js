import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getPortfolio, getTransactions, getUserInfo } from "../controllers/userController.js";

const router = express.Router();

router.get("/portfolio", authMiddleware, getPortfolio);
router.get("/transactions", authMiddleware, getTransactions);
router.get("/me", authMiddleware, getUserInfo);


export default router;
