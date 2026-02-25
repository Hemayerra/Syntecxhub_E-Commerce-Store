import dotenv from "dotenv";
dotenv.config({ path: "./backend/.env" });

import Redis from "ioredis";

console.log("REDIS FROM REDIS.JS =", process.env.UPSTASH_REDIS_URL);

export const redis = new Redis(process.env.UPSTASH_REDIS_URL, {
  tls: {}
});

redis.on("connect", () => {
  console.log("Redis Connected ✅");
});

redis.on("error", (err) => {
  console.log("Redis Connection Error ❌");
});