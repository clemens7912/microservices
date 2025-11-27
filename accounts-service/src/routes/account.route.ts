import { Router } from "express";
import { AccountController } from "../controllers/account.controller";
import { accountService } from "../services/account.service";
import { verifyToken } from "../middleware/auth.middleware";

const accountRouter = Router();
const accountController = new AccountController(accountService);

accountRouter.post('/', verifyToken, accountController.create.bind(accountController));
accountRouter.get('/', verifyToken, accountController.list.bind(accountController));
accountRouter.delete(
    '/:accountNumber', 
    verifyToken, 
    accountController.delete.bind(accountController)
);

accountRouter.post(
    '/internal/transaction',
    verifyToken, 
    accountController.internalTransaction.bind(accountController)
);

export {accountRouter};

