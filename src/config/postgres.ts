import { DataSource } from 'typeorm';
import { config } from './env';
import path from 'path';

export const AppDataSource = new DataSource({
    type: 'postgres',
    host: config.database.host,
    port: config.database.port,
    username: config.database.username,
    password: config.database.password,
    database: config.database.database,
    synchronize: false,
    logging: true,
    entities: [path.join(__dirname, '../core/models/**/*{.ts,.js}')],
    migrations: [path.join(__dirname, '../migrations/**/*{.ts,.js}')],
    migrationsRun: false,
    migrationsTableName: 'migrations',

    // Connection pool settings
    extra: {
        max: 10, // Maximum number of connections
        min: 2,  // Minimum number of connections
        idleTimeoutMillis: 30000,
    },
});

export const initializeDatabase = async () => {
    try {
        // Initialize connection
        if (!AppDataSource.isInitialized) {
            await AppDataSource.initialize();
            console.log('✅ Database connected successfully');
        }

        // Run pending migrations
        const pendingMigrations = await AppDataSource.showMigrations();

        if (pendingMigrations) {
            console.log('🔄 Running pending migrations...');
            await AppDataSource.runMigrations({
                transaction: 'all',
            });
            console.log('✅ Migrations completed successfully');
        } else {
            console.log('✅ Database is up to date');
        }

        // Log entity discovery in development
        if (config.nodeEnv === 'development') {
            const entities = AppDataSource.entityMetadatas.map(e => e.name);
            console.log(`📦 Loaded entities: ${entities.join(', ')}`);
        }

    } catch (error) {
        console.error('❌ Database initialization failed:', error);
        throw error;
    }
};

// Graceful shutdown
export const closeDatabase = async () => {
    try {
        if (AppDataSource.isInitialized) {
            await AppDataSource.destroy();
            console.log('🔌 Database connection closed');
        }
    } catch (error) {
        console.error('❌ Error closing database connection:', error);
        throw error;
    }
};