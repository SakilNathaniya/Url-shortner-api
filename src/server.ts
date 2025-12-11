import 'reflect-metadata';
import { initializeDatabase, closeDatabase } from './config/postgres';
import { createApp } from './app';
import { initializeRedis } from './config/redis';
import * as dotenv from 'dotenv';
import * as path from 'path';

const envPath = path.resolve(__dirname, '../.env');
const result = dotenv.config({ path: envPath });

if (result.error) {
    console.warn('⚠️  .env file not found at:', envPath);
    console.warn('Using environment variables from system');
} else {
    console.log('✅ Environment loaded from:', envPath);
    console.log('📦 Loaded variables:', Object.keys(result.parsed || {}).length);
}

const PORT = process.env.PORT || 3000;

async function bootstrap() {
    try {
        // Initialize database, run migrations & redis.
        await initializeDatabase();
        await initializeRedis();

        // Create Express app
        const app = createApp();

        // Start server
        const server = app.listen(PORT, () => {
            console.log(`🚀 Server is running on http://localhost:${PORT}`);
            console.log(`🔥 API is running on http://localhost:${PORT}/api`);
            console.log(`📊 Health check: http://localhost:${PORT}/health`);
            console.log(`🔧 Environment: ${process.env.NODE_ENV || 'development'}`);
        });

        // Graceful shutdown
        const shutdown = async (signal: string) => {
            console.log(`\n⚠️  ${signal} signal received: closing server...`);

            server.close(async () => {
                console.log('🔌 HTTP server closed');

                try {
                    await closeDatabase();
                    console.log('✅ Graceful shutdown completed');
                    process.exit(0);
                } catch (error) {
                    console.error('❌ Error during shutdown:', error);
                    process.exit(1);
                }
            });

            setTimeout(() => {
                console.error('⚠️  Forced shutdown after timeout');
                process.exit(1);
            }, 10000);
        };

        process.on('SIGTERM', () => shutdown('SIGTERM'));
        process.on('SIGINT', () => shutdown('SIGINT'));

        process.on('uncaughtException', (error) => {
            console.error('❌ Uncaught Exception:', error);
            shutdown('UNCAUGHT_EXCEPTION');
        });

        process.on('unhandledRejection', (reason, promise) => {
            console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
            shutdown('UNHANDLED_REJECTION');
        });

    } catch (error) {
        console.error('❌ Error during server initialization:', error);
        process.exit(1);
    }
}

bootstrap();