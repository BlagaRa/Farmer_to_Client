import express from 'express'
import { adminRoute, protectRoute } from '../middleware/auth.middleware.js';
import { createCategory,
    deleteCategory,
    getAllCategories,
    getCategory, 
    updateCategory} from '../controller/category.controller.js';

const router=express.Router();

router.post('/',protectRoute,adminRoute,createCategory);
router.get('/',getAllCategories);
router.get("/:id",getCategory);
router.delete('/:id',protectRoute,adminRoute,deleteCategory);
router.put("/:id",protectRoute,adminRoute,updateCategory);


export default router;