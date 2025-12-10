import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  startingBalance: { type: Number, default: 10000 },
  cashBalance: { type: Number, default: 10000 },
}, { timestamps: true });

export default mongoose.model("User", userSchema);