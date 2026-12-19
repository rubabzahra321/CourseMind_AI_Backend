
import pino from 'pino';
import { env } from './env.js';

// Never use pino-pretty on Vercel or in production.
const usePrettyPrint =
    !env.isProduction &&
    !env.isTest &&
    process.env.VERCEL !== '1';

export const logger = pino({
    level: env.logLevel,
    redact: {
        paths: [
            'req.headers.authorization',
            'req.headers.cookie',
            'res.headers["set-cookie"]',
        ],
        censor: '[REDACTED]',
    },
    transport: usePrettyPrint
        ? {
            target: 'pino-pretty',
            options: {
                colorize: true,
                translateTime: 'SYS:HH:MM:ss',
                ignore: 'pid,hostname',
            },
        }
        : undefined,
});
