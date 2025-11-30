import { RedisClient } from "bun";

const redisURL = process.env.REDIS_URL || "redis://localhost:6379";

export const redisClient = new RedisClient(redisURL);

redisClient.onconnect = () => {
  console.log("Terhubung ke Redis");
};
