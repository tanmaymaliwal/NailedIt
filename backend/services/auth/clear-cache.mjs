import redis from "../../shared/redis/redis.js";

await redis.del("user:user_3MSFkIGAA7BkzXbeDY6KZqVbBFK");
console.log("deleted");
process.exit(0);