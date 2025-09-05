import { PrismaClient } from "@prisma/client"
const prisma=new PrismaClient()


export const addMoney=async(req,res)=>{
    try {
        const id=req.user.id;
        const {amount}=req.body;
        const existingUser=await prisma.user.findUnique({where:{id}})

        if(!existingUser){
            return res.status(400).json({message:"You are not allowed"})
        }
        if(amount<=0){
            return res.status(400).json({message:"Amount should be bigger than 0"})
        }
        await prisma.user.update({
            where:{id},
            data:{
                amountOfMoney:existingUser.amountOfMoney+Number(amount)
            }
        })
        res.json({message:"Added money with success"})
        
    } catch (error) {
        console.log("error in addMoney");
        res.status(500).json({message:"Server error",error:error.message})
        
    }

}
export const widrawMoney=async(req,res)=>{
    try {
        const {id}=req.user.id;
        const {amount}=req.body;
        const existingUser=await prisma.user.findUnique({where:id})
        if(!existingUser){
            return res.status(400).json({message:"You are not allowed"})
        }
        if(amount<=0){
            return res.status(400).json({message:"The amount should be bigger than 0"})
        }
        if(user.amountOfMoney<amount){
            return res.status(400).json({message:"You dont have enough money"})
        }
        await prisma.user.updateMany({
            where:{id},
            data:{
                amount:existingUser.amountOfMoney-amount
            }
        })
        res.json({message:"Added money with success"})
        
    } catch (error) {
        console.log("error in addMoney");
        res.status(500).json({message:"Server error",error:error.message})
        
    }
}