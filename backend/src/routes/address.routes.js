import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { createAddress, deleteAddress, getAddress, getAllMyAddresses, updateAddress,getUserAddresses } from "../controller/address.controller.js";

const routes = express.Router();

routes.post("/",protectRoute,createAddress);

routes.get('/:id',protectRoute,getAddress);
routes.get('/',protectRoute,getAllMyAddresses);

routes.put('/:id',protectRoute,updateAddress);
routes.delete('/:id',protectRoute,deleteAddress);
routes.get("/user/:id",getUserAddresses);

export default routes;