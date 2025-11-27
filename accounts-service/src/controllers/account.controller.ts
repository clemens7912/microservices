import z from "zod";
import { AccountType, TransactionType } from "../entity/account.entity";
import { AccountService } from "../services/account.service";
import { Request, Response } from "express";
import { SAVINGS_ACCOUNT } from "../constants";

const createSchema = z.object({
    accountType: z.enum(AccountType).optional().default(AccountType.SAVINGS),
    accountName: z.string().optional().default(SAVINGS_ACCOUNT)
});

const transactionSchema = z.object({
    accountNumber: z.string().length(15),
    amount: z.number().positive().multipleOf(0.01),
    type: z.enum(TransactionType)
})

export class AccountController {
    private accountService!: AccountService;

    constructor(accountService: AccountService){
        this.accountService = accountService;
    }

    async create(req: Request, res: Response){
        const {accountType, accountName } = createSchema.parse(req.body);

        const account = await this.accountService.create({
            userId: req.userId,
            accountType, 
            accountName
        });

        return res.status(201).json(account);
    }

    async list(req: Request, res: Response){
        const accounts = await this.accountService.list(req.userId);

        return res.status(200).json(accounts);
    }

    async delete(req: Request, res: Response){
        await this.accountService.delete(req.userId, req.params.accountNumber);

        return res.status(200).json({message: 'Account deleted'});
    }

    async internalTransaction(req: Request, res: Response){
        const {accountNumber, amount, type} = transactionSchema.parse(req.body);

        const account = await this.accountService.updateBalance(
            req.userId,
            accountNumber, 
            type, 
            amount
        );

        return res.status(200).json({
            message: `account transaction ${type} completed`,
            availableBalance: account.balance
        });
    }
}