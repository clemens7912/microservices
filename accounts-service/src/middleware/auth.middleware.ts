import { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken';
import { config } from "../config";
import redis from "../config/redis";

interface TokenPayload {
    id: number, 
    email: string,
    firstName: string,
    lastName: string
}

export const verifyToken = async (
    req: Request, 
    res: Response,
    next: NextFunction
) => {
    const token = req.headers['authorization']?.split(' ')[1];

    if(!token){
        return res.status(403).send({message: 'invalid authorization header'});
    }

    try{
        const decoded = (await jwt.verify(token, config.JWT_SECRET)) as TokenPayload;

        const redisKey = `auth:${decoded.id}:${token}`;
        const redisToken = await redis.get(redisKey);

        if(!redisToken){
            res.status(401).json({ message: 'Unauthorized' });
            return;
        }

        req.userId = decoded.id;
        req.token = token;
    }catch(err: any){
        res.status(401).send({message: 'Unauthorized'});
        return;
    }

    return next();    
}