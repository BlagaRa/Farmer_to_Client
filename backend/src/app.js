import express from "express";
import { ENV } from "./config/env.js";
import cors from 'cors';

import cookieParser from 'cookie-parser'
import authRoutes from './routes/auth.routes.js'
import productsRoutes from './routes/products.routes.js'
import categoryRoutes from './routes/category.routes.js'
import ordersRoutes from './routes/orders.routes.js'
import addressRoutes from './routes/address.routes.js'
import cartRoutes from './routes/cart.routes.js'
import accountRoutes from './routes/account.routes.js'
import moneyRoutes from './routes/money.routes.js'


const corsOptions = {
  origin: 'http://localhost:5173', 
  credentials: true,
};



const app = express();

app.use(express.json());
app.use(cookieParser())
app.use(cors(corsOptions)); 

app.use('/api/auth',authRoutes);
app.use("/api/products",productsRoutes);
app.use('/api/category',categoryRoutes);
app.use('/api/orders',ordersRoutes);
app.use("/api/address",addressRoutes);
app.use('/api/cart',cartRoutes);
app.use('/api/account',accountRoutes)
app.use('/api/money',moneyRoutes);

app.listen(ENV.PORT, () => {
  console.log(`Server is running on http://localhost:${ENV.PORT}`);
});