import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  { interviewCoin: { type: Number, default: 0 } },
  { strict: false }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;