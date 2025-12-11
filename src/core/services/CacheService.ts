import { Service } from "typedi";
import { getRedis } from "../../config/redis";

@Service()
export class CacheService {
    private redis: any;

    constructor() {
        try {
            this.redis = getRedis();
        } catch {
            this.redis = null;
        }
    }

    public async get(key: string): Promise<string | null> {
        if (!this.redis) {
            return null;
        }

        try {
            return await this.redis.get(key);
        } catch {
            return null;
        }
    }

    public async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
        if (!this.redis) {
            return;
        }

        try {
            if (ttlSeconds) {
                await this.redis.set(key, value, 'EX', ttlSeconds);
            } else {
                await this.redis.set(key, value);
            }
        } catch {
        }
    }

    public async exists(key: string): Promise<boolean> {
        if (!this.redis) return false;

        try {
            const val = await this.redis.exists(key);
            return val === 1;
        } catch {
            return false;
        }
    }
}
