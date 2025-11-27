import express, { Request, Response } from 'express';
import { config } from './config';
import helmet from 'helmet';
import { AppDataSource } from './data-source';
import logger from './config/logger';
import { indexRouter } from './routes/index.route';
import init from './init';
import { authRotuer } from './routes/auth.route';
import { errorHandler } from './middleware/error.middleware';
import { reqLogger } from './middleware/req.middleware';
import { corsMiddleware } from './middleware/cors.middleware';

const app = express()

app.use(helmet());
app.use(corsMiddleware);

app.use(reqLogger);
app.use(express.json());

//routes
app.use('/api/v1/auth', authRotuer);
app.use('/api/v1/auth', indexRouter);

//error handler
app.use(errorHandler);

//Database and server init
AppDataSource.initialize()
    .then(async () => {
        await init();

        const server = app.listen(config.PORT, () => {
            logger.info(
                `${config.SERVICE_NAME} is running on port ${config.PORT}`
            );
        });
    })
    .catch((err) => {
        logger.error('Error during data source initialization', err);
    });