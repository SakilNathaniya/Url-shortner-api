import 'reflect-metadata';
import express from 'express';
import { useContainer, useExpressServer } from 'routing-controllers';
import path from 'path';
import { Container } from 'typedi';

export function createApp() {
    const app = express();
    app.use(express.urlencoded({ extended: true }));

    useContainer(Container);

    app.get('/health', (req, res) => {
        res.json({
            status: 'ok',
            timestamp: new Date().toISOString(),
            env: process.env.NODE_ENV || 'development'
        });
    });

    app.get('/api', (req, res) => {
        res.json({
            name: 'URL Shortener API',
            version: require('../package.json').version,
            status: 'running',
        });
    });

    const controllersPath = path.join(__dirname, 'core/controllers/**/*{.ts,.js}');
    const middlewaresPath = path.join(__dirname, 'core/middlewares/**/*{.ts,.js}');

    // Setup routing-controllers with auto-discovery
    useExpressServer(app, {
        controllers: [controllersPath],
        middlewares: [middlewaresPath],
        defaultErrorHandler: false,
        validation: true,
        classTransformer: true,
        development: process.env.NODE_ENV !== 'production',
        routePrefix: '/api',
    });

    return app;
}
