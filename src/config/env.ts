import dotenv from 'dotenv';

dotenv.config();
if (process.env.NODE_ENV === 'development') {
    dotenv.config({ path: '.env.local', override: true });
}
export const config = {
    port: parseInt(process.env.PORT || '3000'),
    nodeEnv: process.env.NODE_ENV || 'development',
    baseUrl: process.env.BASE_URL || 'http://localhost:3000',

    database: {
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT || '5432'),
        username: process.env.DB_USERNAME || 'postgres',
        password: process.env.DB_PASSWORD || 'postgres',
        database: process.env.DB_DATABASE,
    },

    redis: {
        host: process.env.REDIS_HOST || '127.0.0.1',
        port: parseInt(process.env.REDIS_PORT || '6379'),
        password: process.env.REDIS_PASSWORD || undefined,
    },

    rateLimit: {
        max: parseInt(process.env.RATE_LIMIT_MAX || '10'),
        windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '3600000'),
    },

    shortCode: {
        length: parseInt(process.env.CODE_LENGTH || '6'),
    },

    cache: {
        ttl: parseInt(process.env.CACHE_TTL || '86400'),
    },
};