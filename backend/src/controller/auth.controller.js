import { PrismaClient } from "@prisma/client";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
import { ENV } from "../config/env.js";
import {redis} from '../lib/redis.js'
const prisma = new PrismaClient();

const generateTokens=(userId)=>{
    const accessToken=jwt.sign({userId},ENV.ACCESS_TOKEN_SECRET,{
        expiresIn:"15m",
    })
    const refreshToken=jwt.sign({userId},ENV.REFRESH_TOKEN,{
        expiresIn:"7d",
    })
    return {accessToken,refreshToken}

}

const storeRefreshToken=async(userId,refreshToken)=>{
    await redis.set(`refresh_token:${userId}`,refreshToken,"EX",7*24*60*60)
}

const setCookies=(res,accessToken,refreshToken)=>{
    res.cookie('accessToken',accessToken,{
        httpOnly:true,
        secure:ENV.NODE_ENV==='production',
        sameSite:'strict',
        maxAge:15*60*1000
    })
    res.cookie('refreshToken',refreshToken,{
        httpOnly:true,
        secure:ENV.NODE_ENV==='production',
        sameSite:'strict',
        maxAge:7*24*60*60*1000
    })
}

export async function signup(req, res) {
    const { firstName, lastName, email, role, password,phone } = req.body;

    if (!firstName || !lastName || !email || !role || !password) {
        return res.status(400).json({ message: "Toate câmpurile sunt obligatorii." });
    }

    if (!['CLIENT', 'FARMER'].includes(role)) {
         return res.status(400).json({ message: "Rolul specificat este invalid. Trebuie să fie 'CLIENT' sau 'FARMER'." });
    }

    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(409).json({ message: "Un utilizator cu acest email există deja." });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await prisma.user.create({
            data: {
                firstName,
                lastName,
                email,
                role, 
                password: hashedPassword, 
                phone,
            }
        });
        

        const {accessToken,refreshToken}=generateTokens(user.id)
        await storeRefreshToken(user.id,refreshToken)
        setCookies(res,accessToken,refreshToken)

        res.status(201).json({ message: "Utilizator înregistrat cu succes!",
             user:{
                id:user.id,
                firstName:user.firstName,
                lastName:user.lastName,
                email:user.email,
                phone:user.phone,
                role:user.role
             }} );

    } catch (error) {
        console.error("Eroare în funcția signup:", error);
        res.status(500).json({ message: "A apărut o eroare pe server la înregistrare." });
    }
}

export async function login(req,res){
    try {
        const {email,password}=req.body;
        const user=await prisma.user.findUnique({where:{email}})
        if(!user){
            return res.status(400).json({ message: "Wrong credentials" });
        }
        const isPasswordValid=await bcrypt.compare(password,user.password);
        if(!isPasswordValid){
            return res.status(400).json({ message: "Wrong credentials" });
        }
        if(user.isBanned===true){
            return res.status(400).json({message:"You have been baned"})
        }
        const {accessToken,refreshToken}=generateTokens(user.id);
        await storeRefreshToken(user.id, refreshToken);

        setCookies(res, accessToken, refreshToken);

        res.status(200).json({
            message: "Login successfully",
            user: {
                id: user.id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phone:user.phone,
                role:user.role,
                score:user.score,
                isBanned:user.isBanned,
                avatarImage:user.avatarImage,
                amountOfMoney:user.amountOfMoney
            },
        });

    } catch (error) {
        res.status(500).json({message:"Server error",error:error.message})
        console.log('Error in login function')
        
    }


}

export async function logout(req,res){
    try {
        const refreshToken=req.cookies.refreshToken;
        if(refreshToken){
            const decoded=jwt.verify(refreshToken,ENV.REFRESH_TOKEN);
            await redis.del('refresh_token:'+decoded.userId)
        }
        res.clearCookie('accessToken');
        res.clearCookie('refreshToken');
        res.json({message:"Logged out successfully"})

    } catch (error) {
        res.status(500).json({message:'Server error',error:error.message});
        console.log('Error in logout function')
        
    }

}

export async function refreshToken(req,res){
    try {
        const refreshToken=req.cookies.refreshToken;
        if(!refreshToken){
            return res.status(401).json({message:"No refresh token provided"});
        }

        const decoded=jwt.verify(refreshToken,ENV.REFRESH_TOKEN);
        const storedToken=await redis.get(`refresh_token:${decoded.userId}`);
        if(storedToken!==refreshToken){
            return res.status(401).json({message:"Invalid refresh token"})
        }
        const accessToken=jwt.sign({userId:decoded.userId},ENV.ACCESS_TOKEN_SECRET,{expiresIn:'15m'})
        res.cookie('accessToken',accessToken,{
            httpOnly:true,
            secure:ENV.NODE_ENV==='production',
            sameSite:'strict',
            maxAge:15*60*1000
        })
        res.json({message:"Token refreshed successfylly"})
    } catch (error) {
        res.status(500).json({message:"Server error",error:error.message})
        console.log('Error in refreshToken')
    }
}

export const getProfile = async (req, res) => {
	try {
        res.json(req.user);
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message });
	}
};