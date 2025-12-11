import { ExpressErrorMiddlewareInterface, Middleware } from 'routing-controllers';
import { Service } from 'typedi';

@Service()
@Middleware({ type: 'after' })
export class ErrorHandlerMiddleware implements ExpressErrorMiddlewareInterface {

    error(error: any, req: any, res: any, next: (err?: any) => any) {
        console.error(
            `❌ ERROR: ${req.method} ${req.originalUrl}\n`,
            error.stack || error
        );

        const status = error.httpCode || error.status || 500;

        return res.status(status).json({
            success: false,
            message: error.message || 'Internal Server Error',
            status,
            timestamp: new Date().toISOString(),
            path: req.originalUrl
        });
    }
}
