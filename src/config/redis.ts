import Redis from 'ioredis';
import { config } from './env';
import chalk from 'chalk';

let redis: Redis | null = null;


export const initializeRedis = async () => {
    try {
        redis = new Redis({
            host: config.redis.host,
            port: config.redis.port,
            password: config.redis.password || undefined,

            // Prevent aggressive reconnection
            retryStrategy: (times) => {
                if (times > 3) {
                    console.error('❌ Redis: Max retry attempts reached. Giving up.');
                    return null;
                }
                const delay = Math.min(times * 1000, 3000);
                console.log(`🔄 Redis: Retry attempt ${times} in ${delay}ms...`);
                return delay;
            },

            maxRetriesPerRequest: 1,
            enableReadyCheck: true,
        });

        // Handle connection success
        redis.on('connect', async () => {
            console.log(chalk.bgGreen('--- Redis connected successfully ---'));
        });

        // Handle connection errors
        redis.on('error', (err: Error) => {
            console.error(chalk.bgRed(`--- Redis connection error: ${err.message} ---`));
            redis?.disconnect();
        });

        redis.on('reconnecting', () => {
            console.error(chalk.bgRed(`--- Reconnecting to Redis ---`));
        });

        redis.on('end', () => {
            console.error(chalk.bgRed(`--- Redis Connection Ended ---`));
        });

        return redis;

    } catch (err) {
        console.error('❌ Failed to initialize Redis:', err instanceof Error ? err.message : err);
        console.error('⚠️  Application will continue without Redis. Caching will be disabled.');

        if (redis) {
            redis.disconnect();
            redis = null;
        }

        return null;
    }
};

export const getRedis = (): Redis => {
    if (!redis) {
        throw new Error('Redis is not available');
    }
    return redis;
};

export const closeRedis = async () => {
    if (redis) {
        await redis.quit();
        console.log('🔌 Redis connection closed');
    }
};
