import express from "express"
import {protectRoute} from "../middleware/auth.middleware.js"
import { createProduct,
    deleteProduct,
    getAllFarmersProducts,
    getAllProducts,getProduct,
    updateProduct,
getAllMyProducts } from "../controller/products.controller.js";
const router=express.Router();

router.post('/',protectRoute,createProduct);
router.get("/:id",getProduct);
router.get("/",getAllProducts);
router.delete("/:id",protectRoute,deleteProduct);
router.put("/:id",protectRoute,updateProduct);
router.get("/client/:farmerId",getAllFarmersProducts)
router.get("/profile/products",protectRoute,getAllMyProducts)


export default router;