// src/server.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";

// Import routes
import authRoutes from "./routes/authRoutes.js";
import stockRoutes from "./routes/stocks.js";
import userRoutes from "./routes/userRoutes.js";



const app = express();



// Middlewares
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use('/api/user',userRoutes)

// Routes
app.get("/", (req, res) => {
  res.send("SandStox backend running!");
});

app.use("/api/stocks", stockRoutes);

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("DB Error:", err));

// Start server
app.listen(5001, () => console.log("Server running on port 5001"));
