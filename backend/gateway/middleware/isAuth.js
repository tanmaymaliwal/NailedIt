import axios from "axios";
import { getAuth } from "@clerk/express";
import redis from "../../shared/redis/redis.js";
import { userKey, cacheUser } from "../lib/userCache.js";

export async function isAuth(req, res, next) {
  try {
    const { isAuthenticated, userId } = getAuth(req);
    if (!isAuthenticated) {
      return res.status(401).json({ success: false, message: "Not authenticated" });
    }

    // 1. Redis first (filled at login)
    try {
      const cached = await redis.get(userKey(userId));
      if (cached) {
        req.user = JSON.parse(cached);
        console.log("Authenticated user:", req.user);
        return next();
      }
    } catch (err) {
      console.error("Redis read failed:", err.message);
    }

    // 2. Fallback: cache expired or Redis was empty, so ask the auth service
    const { data } = await axios.post(
      `${process.env.AUTH_SERVICE_URL}/api/auth/login`,
      {},
      { headers: { Authorization: req.headers.authorization } }
    );

    await cacheUser(userId, data);
    req.user = data;
    console.log("Authenticated user:", req.user);
    next();
  } catch (error) {
    console.error("isAuth failed:", error.response?.status, error.response?.data || error.message);
  
    const status = error.response?.status || 500;
    return res.status(status).json({
      success: false,
      message: error.response?.data?.error || error.message,
    });
  }
}