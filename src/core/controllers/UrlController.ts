import 'reflect-metadata';
import { Body, Get, HttpCode, JsonController, Param, Post, Req, Res } from 'routing-controllers';
import { Service } from 'typedi';
import { UrlService } from '../services/UrlService';
import { Request, Response } from 'express';
import { CreateUrl } from './requests/CreateUrl';
import { Base62 } from '../../utils/Base62';
import { config } from '../../config/env';
import { Url } from '../models/Url';
import { CacheService } from '../services/CacheService';

@JsonController('/url')
@Service()
export class UrlController {
    constructor(
        private urlService: UrlService,
        private cacheService: CacheService
    ) {
        // --
    }

    @Get()
    @HttpCode(200)
    public async urlList(@Req() req: Request, @Res() response: Response): Promise<Response> {
        const getUrl = await this.urlService.find({});
        return response.send(getUrl);

    }

    @Post()
    public async urlShorten(@Body({ validate: true }) payload: CreateUrl, @Req() req: any, @Res() response: any): Promise<any> {
        const longUrl = payload.longUrl.trim().toLowerCase();

        const urlHash = this.hashUrl(longUrl);
        const cacheKey = `url:hash:${urlHash}`;

        const cacheExist = await this.cacheService.get(cacheKey);
        if (cacheExist) {
            return response.status(200).send({
                status: 1,
                message: 'Got your url successfully',
                data: {
                    shortUrl: `${config.baseUrl}/${cacheExist}`,
                    shortCode: cacheExist,
                    longUrl,
                }
            });
        }

        const existingUrl = await this.urlService.findOne({ where: { longUrl, isActive: true } });
        if (existingUrl) {
            await this.cacheService.set(cacheKey, existingUrl.shortCode, 43200);
            await this.cacheService.set(`url:short:${existingUrl.shortCode}`, existingUrl.longUrl, 43200);

            return response.status(200).send({
                status: 1,
                message: 'Got your url successfully',
                data: {
                    shortUrl: `${config.baseUrl}/${existingUrl.shortCode}`,
                    shortCode: existingUrl.shortCode,
                    longUrl: existingUrl.longUrl,
                    createdDate: existingUrl.createdAt,
                }
            })
        }


        let shortCode: string;
        if (payload.customAlias) {
            const existingAlias = await this.urlService.findOne({ where: { shortCode: payload.customAlias } });

            if (existingAlias) {
                return response.status(400).json({
                    status: 0,
                    message: 'Custom alias already taken'
                });
            }

            shortCode = payload.customAlias;
        } else {
            shortCode = await this.generateUniqueShortCode();
        }

        const newUrl = new Url()
        newUrl.longUrl = longUrl;
        newUrl.shortCode = shortCode;
        newUrl.customAlias = payload.customAlias ?? null;
        newUrl.isActive = true;
        newUrl.clicks = 0;

        const savedUrl = await this.urlService.create(newUrl);
        await this.cacheService.set(cacheKey, shortCode, 43200);
        await this.cacheService.set(`url:short:${shortCode}`, longUrl, 43200);

        return response.status(200).send({
            status: 1,
            message: 'Created your url successfully',
            data: {
                shortUrl: `${config.baseUrl}/${savedUrl.shortCode}`,
                shortCode: savedUrl.shortCode,
                longUrl: savedUrl.longUrl,
                createdAt: savedUrl.createdAt,
            }
        })
    }

    @Get('/:shortCode')
    public async shortCode(@Param('shortCode') shortCode: string, @Req() req: any, @Res() response: any): Promise<any> {
        const cachedUrl = await this.cacheService.get(`url:short:${shortCode}`);

        if (cachedUrl) {
            return response.redirect(302, cachedUrl);
        }

        const url = await this.urlService.findOne({ where: { shortCode, isActive: true } });

        if (!url) {
            return response.status(404).json({
                status: 0,
                message: 'URL not found'
            });
        }

        const urlHash = this.hashUrl(url.longUrl);
        await this.cacheService.set(`url:short:${shortCode}`, url.longUrl, 43200);
        await this.cacheService.set(`url:hash:${urlHash}`, shortCode, 43200);

        return response.redirect(302, url.longUrl);
    }

    private async generateUniqueShortCode(): Promise<string> {
        let shortCode: string;
        let attempts = 0;
        const maxAttempts = 5;

        while (attempts < maxAttempts) {
            const timestamp = Date.now();
            const random = Math.floor(Math.random() * 1000000);
            const combined = timestamp + random;

            shortCode = Base62.encode(combined);
            const shortCodeExist = await this.urlService.findOne({ select: ['id', 'shortCode'], where: { shortCode } });
            if (!shortCodeExist) {
                return shortCode;
            }

            attempts++;
        }

        const fallbackCode = Base62.encode(Date.now()) + Base62.encode(Math.floor(Math.random() * 100000));
        return fallbackCode.substring(0, 8);
    }

    private hashUrl(url: string): string {
        const crypto = require('crypto');
        return crypto.createHash('sha256').update(url).digest('hex');
    }
}