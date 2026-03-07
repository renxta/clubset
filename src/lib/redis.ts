import { createClient } from "redis";

const redisUrl = process.env.REDIS_URL;

export const redis = redisUrl
  ? createClient({ url: redisUrl })
  : null;

if (redis) {
  redis.on("error", (error) => {
    console.error("Redis Client Error", error);
  });
}

export async function getRedis() {
  if (!redis) {
    return null;
  }

  if (!redis.isOpen) {
    await redis.connect();
  }

  return redis;
}
