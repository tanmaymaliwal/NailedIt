import redis from "../../../shared/redis/redis.js";
import User from "../models/user.model.js";

export function getMe(req, res) {
    res.json(req.user)
};

export const useInteriewCoins = async (req, res) => {
    try {
        const { coins, action } = req.body;
        const amount = Number(coins);

        if (!Number.isFinite(amount) || amount <= 0) {
            return res.status(400).json({ success: false, message: "coins must be a positive number" });
        }

        // requireUser already attached the Mongo user to req.user
        const user = await User.findOneAndUpdate(
            { _id: req.user._id, interviewCoin: { $gte: amount } },
            { $inc: { interviewCoin: -amount } },
            { new: true }
        );
        try {
            await redis.del(`user:${user.clerkUserId}`); // use your real userKey format from Step 1
          } catch (err) {
            console.error("cache invalidate failed:", err.message);
          }
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "Not enough coins",
                interviewCoin: req.user.interviewCoin,
            });
        }

        return res.status(200).json({
            success: true,
            message: "Interview Coins updated successfully",
            action,
            interviewCoin: user.interviewCoin,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: error.message });
    }
};