import { Request, Response, Router } from "express";
import { config } from "../config";

const indexRouter = Router();

indexRouter.get('/health', async (req: Request, res: Response) => {
    res.json({service: config.SERVICE_NAME, status: 'ok'});
}); 

indexRouter.get('/', async (req: Request, res: Response) => {
    res.json({service: config.SERVICE_NAME, status: 'running'});
});

export { indexRouter };