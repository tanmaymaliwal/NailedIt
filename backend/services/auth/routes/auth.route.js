import express from 'express';
import { requireUser } from '../middleware/requireUser.js';
import { getMe } from '../controllers/auth.controller.js';

const authRouter = express.Router();

authRouter.post('/login', requireUser, getMe);


export default authRouter;