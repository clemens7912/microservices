import { NextFunction, Request, Response } from 'express';
import { CustomError } from './../types/index.d';
import logger from '../config/logger';
import {z} from 'zod';

export const errorHandler = (
    error: CustomError, 
    req: Request, 
    res: Response,
    next: NextFunction
): void => {
    logger.error(error);

    if(error instanceof z.ZodError) {
        res.status(400).json({
            status: 'error',
            message: 'Invalid input',
            errors: error.issues,
        });
        return;
    }

    const statusCode = error.statusCode || 500;
    const message = error.message || 'Internal server error';
    const status = error.status || 'error';

    if(process.env.NODE_ENV !== 'production'){
        logger.error({
            message,
            stack: error.stack,
            path: req.path,
            method: req.method,
            body: req.body,
            query: req.query
        });
    }

    res.status(statusCode).json({
        status,
        message
    });
}

