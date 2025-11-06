import { Application, Request, Response } from "express";
import { createProxyMiddleware, Options } from "http-proxy-middleware";
import { config } from './';
import logger from "./logger";
import { ProxyErrorResponse, ServiceConfig } from './../types';


class ServiceProxy {
    private static readonly serviceConfig: ServiceConfig[] = [
        {
            path: '/api/v1/auth',
            url: config.AUTH_SERVICE_URL,
            pathRewrite: { '^/': '/api/v1/auth/' },
            name: 'auth-service',
            timeout: 5000
        },
        {
            path: '/api/v1/accounts',
            url: config.ACCOUNTS_SERVICE_URL,
            pathRewrite: { '^/': '/api/v1/accounts/' },
            name: 'accounts-service',
        },
        {
            path: '/api/v1/transactions',
            url: config.TRANSACTION_SERVICE_URL,
            pathRewrite: { '^/': '/api/v1/transactions/' },
            name: 'transactions-service',
        }
    ];

    public static createProxyOptions(service: ServiceConfig): Options {
        return {
            target: service.url,
            changeOrigin: true,
            pathRewrite: service.pathRewrite,
            timeout: service.timeout || config.DEFAULT_TIMEOUT,
            logger: logger,
            on: {
                error: ServiceProxy.handleProxyError,
                proxyReq: ServiceProxy.handleProxyRequest,
                proxyRes: ServiceProxy.handleProxyResponse
            }
        }
    }

    public static handleProxyError(err: Error, req: any, res: any): void {
        logger.error(`Proxy error for ${req.path}: `, err);

        const errorResponse: ProxyErrorResponse = {
            message: 'Service unavailable',
            status: 503, 
            timestamp: new Date().toISOString()
        };

        res.status(503).setHeader('Contenty-type', 'application/josn')
            .end(JSON.stringify(errorResponse));
    }

    public static handleProxyRequest(proxyReq: any, req: any): void {

    }

    public static handleProxyResponse(proxyRes: any, req: any): void{

    }

    public static setupProxy(app: Application): void {
        ServiceProxy.serviceConfig.forEach((service) => {
            const proxyOptions = ServiceProxy.createProxyOptions(service);
            app.use(service.path, createProxyMiddleware(proxyOptions));
            logger.info(`Configured proxy for ${service.name} at ${service.path}`);
        });
    }
}

export const proxyServices = (app: Application) => {
    ServiceProxy.setupProxy(app);
}