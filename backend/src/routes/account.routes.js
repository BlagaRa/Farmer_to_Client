import express from 'express'
import { protectRoute } from '../middleware/auth.middleware.js';
import { getAllFarmers, getMyAccountInfo, getOtherAccountInfo, updateAccountInfo } from '../controller/account.controller.js';

const router = express.Router();

router.get('/',protectRoute,getMyAccountInfo);
router.put('/',protectRoute,updateAccountInfo);
router.get('/:id',getOtherAccountInfo);
router.get('/farmers/all-farmers',getAllFarmers);


export default router;