import express from 'express'
import { protectRoute } from '../middleware/auth.middleware.js';
import { addMoney, widrawMoney } from '../controller/money.controller.js';
const routes=express.Router();

routes.put('/scoate',protectRoute,widrawMoney);
routes.put('/adauga',protectRoute,addMoney);


export default routes;