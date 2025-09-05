import jwt from 'jsonwebtoken'
import { ENV } from '../config/env.js';
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const protectRoute=async (req,res,next)=>{
    try {
        const accessToken=req.cookies.accessToken;
        if(!accessToken){
            return res.status(401).json({message:"Unauthorized - No token provided"})
        }
        try {
            const decoded=jwt.verify(accessToken,ENV.ACCESS_TOKEN_SECRET);
            const id=decoded.userId
            const user=await prisma.user.findUnique({
                where:{id}
            })

            if(!user){
                return res.status(401).json({message:"User not found"})
            }
            req.user=user;
            next();
        } catch (error) {
            if(error.name==='TokenExpiredError'){
                return res.status(401).json({message:"Token expired"})
            }
            throw error;
            
        }
    } catch (error) {
        console.log("Error in protectCoute middleware",error.message);
        return res.status(500).json({message:"Unauthorized invalid token"})
    }
}

export const adminRoute=(req,res,next)=>{
    if(req.user && req.user.role==='ADMIN'){
        next()
    }else{
        return res.status(401).json({message:"Admin Only"})
    }
}
