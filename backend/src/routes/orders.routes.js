import express from "express";
import { adminRoute, protectRoute } from "../middleware/auth.middleware.js";
import { createOrders,
    deleteOrder, 
    getAllOrders, 
    getOrder, 
    payOrder, 
    updateOrder
     } from "../controller/orders.controller.js";

const routes = express.Router();

routes.put("/pay-order/:orderId",protectRoute,payOrder);
routes.post('/',protectRoute,createOrders)
routes.get('/',protectRoute,getAllOrders)
routes.get('/:id',protectRoute,getOrder);
routes.put("/:id",protectRoute,updateOrder)
routes.delete("/:id",protectRoute,deleteOrder);

export default routes;