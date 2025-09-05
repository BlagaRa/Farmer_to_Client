import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { addToCart, getCartProducts, removeAllFromCart, removeFromCart} from '../controller/cart.controller.js';

const routes=express.Router();

routes.get('/',protectRoute,getCartProducts);
routes.post('/',protectRoute,addToCart)
routes.delete('/',protectRoute,removeAllFromCart)
routes.put('/remove/:productId',protectRoute,removeFromCart)



export default routes;