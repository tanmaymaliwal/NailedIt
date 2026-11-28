import express from 'express';
import { requireUser } from '../middleware/requireUser.js';
import { addCoins, getMe,  useInteriewCoins } from '../controllers/auth.controller.js';

const authRouter = express.Router();

authRouter.post('/login', requireUser, getMe);



authRouter.post('/use-coins', requireUser, useInteriewCoins);



export default authRouter;