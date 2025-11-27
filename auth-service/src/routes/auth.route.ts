import { verifyToken } from '../middleware/auth.middleware';
import { AuthController } from './../controllers/auth.controller';
import { Router } from "express";

const authRotuer = Router();
const authController = new AuthController();

authRotuer.post('/register', authController.register.bind(authController));
authRotuer.post('/login', authController.login.bind(authController));
authRotuer.post('/logout', verifyToken, authController.logout.bind(authController));

export { authRotuer };