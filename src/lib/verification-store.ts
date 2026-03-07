import { getRedis } from "@/lib/redis";

type MemoryEntry = {
  code: string;
  expiresAt: number;
};

const memoryStore = new Map<string, MemoryEntry>();

const now = () => Date.now();

const getMemoryEntry = (userId: string) => {
  const entry = memoryStore.get(userId);
  if (!entry) return null;

  if (entry.expiresAt <= now()) {
    memoryStore.delete(userId);
    return null;
  }

  return entry;
};

export async function setVerificationCode(
  userId: string,
  code: string,
  ttlSeconds = 600
) {
  const redis = await getRedis();
  if (redis) {
    await redis.set(`verify:${userId}`, code, { EX: ttlSeconds });
    return "redis" as const;
  }

  memoryStore.set(userId, {
    code,
    expiresAt: now() + ttlSeconds * 1000,
  });

  return "memory" as const;
}

export async function getVerificationCode(userId: string) {
  const redis = await getRedis();
  if (redis) {
    return redis.get(`verify:${userId}`);
  }

  return getMemoryEntry(userId)?.code ?? null;
}

export async function deleteVerificationCode(userId: string) {
  const redis = await getRedis();
  if (redis) {
    await redis.del(`verify:${userId}`);
    return;
  }

  memoryStore.delete(userId);
}
