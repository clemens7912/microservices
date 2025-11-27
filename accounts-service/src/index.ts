import express, { Request, Response } from 'express';
import { config } from './config';
import { AppDataSource } from './data-source';
import logger from './config/logger';
import { indexRouter } from './routes/index.route';
import init from './init';
import { errorHandler } from './middleware/error.middleware';
import { reqLogger } from './middleware/req.middleware';
import { accountRouter } from './routes';

const app = express()

app.use(reqLogger);
app.use(express.json());

//routes
app.use('/', indexRouter);
app.use('/api/v1/accounts', accountRouter);

//error handler
app.use(errorHandler);

//Database and server init
AppDataSource.initialize()
    .then(async () => {
        await init();

        app.listen(config.PORT, () => {
            logger.info(
                `${config.SERVICE_NAME} is running on port ${config.PORT}`
            );
        });
    })
    .catch((err) => {
        logger.error('Error during data source initialization', err);
    });