import { PrismaClient, Role } from "@prisma/client"
const prisma=new PrismaClient()

export const getMyAccountInfo=async(req,res)=>{
    try {
        const id=req.user.id;
        const user=await prisma.user.findUnique({
            where:{id},
        })
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        res.status(200).json({user})
    } catch (error) {
        console.log("Error in getAccountInfo:", error);
        res.status(500).json({message:"Internal server error"})
    }
}

export const updateAccountInfo=async(req,res)=>{
    try {
        const id=req.user.id;
        const {firstName,lastName,avatarImage,phone}=req.body;
        const updatedUser=await prisma.user.update({
            where:{id},
            data:{firstName,lastName,avatarImage,phone}
        })
        if(!updatedUser){
            return res.status(404).json({message:"User not found"})
        }
        res.status(200).json({user:updatedUser})
    } catch (error) {
        console.log("Error in updateAccountInfo:", error);
        res.status(500).json({message:"Internal server error"})
    }

}
export const getOtherAccountInfo=async(req,res)=>{
    try {
        const {id}=req.params;
        const user=await prisma.user.findUnique({
            where:{id},
        })
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        res.status(200).json({
            user:{
                lastName:user.lastName,
                firstName:user.firstName,
                avatarImage:user.avatarImage,
                phone:user.phone,
                role:user.role,
                score:user.score,
                email:user.email
            }
        })
    } catch (error) {
        
    }
}

export const getAllFarmers=async(req,res)=>{
    try {
        const farmers=await prisma.user.findMany({
            where:{
                role:"FARMER"
            },
            select:{
                firstName:true,
                lastName:true,
                avatarImage:true,
                phone:true,
                role:true,
                score:true,
                email:true,
                id:true
            }
        })
        if(!farmers){
            return res.status(400).json({message:"No farmers found"})
        }
        
        res.json({
            farmers
        });
    } catch (error) {
        console.log('Error in getAllFarmers')
        res.status(500).json({message:"Server error",error:error.message})
        
    }

}