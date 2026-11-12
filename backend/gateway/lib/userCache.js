import redis from "../../shared/redis/redis.js";

export const CACHE_SECONDS = 60*60*24;
export const userKey = (userId) => `user:${userId}`;

export async function cacheUser(userId, user) {
  try {
    await redis.set(userKey(userId), JSON.stringify(user), "EX", CACHE_SECONDS);
  } catch (err) {
    console.error("Redis write failed:", err.message);
  }
}