import * as express from 'express';
import { ExpressMiddlewareInterface, Middleware } from 'routing-controllers';
import { Service } from 'typedi';

@Service()
@Middleware({ type: 'before' })
export class LogMiddleware implements ExpressMiddlewareInterface {

    private formatTimestamp() {
        const now = new Date();

        const YYYY = now.getFullYear();
        const MM = String(now.getMonth() + 1).padStart(2, '0');
        const DD = String(now.getDate()).padStart(2, '0');

        const HH = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');

        return `${YYYY}-${MM}-${DD} ${HH}:${mm}:${ss}`;
    }

    public use(req: express.Request, res: express.Response, next: express.NextFunction): any {
        const startTime = Date.now();
        const timestamp = this.formatTimestamp();

        console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);

        res.on('finish', () => {
            const duration = Date.now() - startTime;
            const endTimestamp = this.formatTimestamp();
            console.log(`[${endTimestamp}] ${req.method} ${req.originalUrl} - ${res.statusCode} (${duration}ms)`);
        });

        next();
    }
}
