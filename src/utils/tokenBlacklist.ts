import { redisClient } from "../lib/redis";

const BLACKLIST_PREFIX = "blacklist:jti:";

export async function blacklistToken(jti: string, exp: number): Promise<void> {
  const key = BLACKLIST_PREFIX + jti;

  const ttl = exp - Math.floor(Date.now() / 1000);
  if (ttl > 0) {
    // simpan token sebagai key dengan nilai dummykey & set expiry Redis sesuai sisa waktu token
    await redisClient.set(key, "1");
    await redisClient.expire(key, ttl);
  }
}

export async function isTokenBlacklisted(jti: string): Promise<boolean> {
  return await redisClient.exists(BLACKLIST_PREFIX + jti);
}
