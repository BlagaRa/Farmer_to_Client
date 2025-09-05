import { PrismaClient } from "@prisma/client"
const prisma=new PrismaClient()

export const createAddress=async(req,res)=>{
    try {
        const id=req.user.id;
        const {address,country,county,locality,zipcode}=req.body;

        if(!address || !country || !county || !locality || !zipcode){
            return res.status(400).json({message:"All fields are required"})
        }
        const existingAddress=await prisma.address.findFirst({
            where:{
                userId:id,
                address,
                country,
                county,
                locality,
                zipcode
            }
        })
        if(existingAddress){
            return res.status(400).json({message:"Address already exists"})
        }
        await prisma.address.updateMany({
            where:{userId:id},
            data:{isMain:false}
        })
        const newAddress=await prisma.address.create({
            data:{
                userId:id,
                address,
                country,
                county,
                locality,
                zipcode,
                isMain:true
            }
        })
        res.status(201).json({message:"Address created successfully",newAddress})
        
    } catch (error) {
        console.error("Eroare în funcția createAddress:", error);
        res.status(500).json({ message: "A apărut o eroare pe server la crearea adresei." });
        
    }
}

export const getAddress=async(req,res)=>{
    try {
        const id=req.params.id;
        const userId=req.user.id;
        const existingAddress=await prisma.address.findUnique({where:{id,userId}})
        if(!existingAddress){
            return res.status(404).json({message:"Address not found"})
        }
        res.json(existingAddress)
    } catch (error) {
        
        console.error("Eroare în funcția getAddress:", error);
        res.status(500).json({ message: "A apărut o eroare pe server la preluarea adresei." });
    }

}

export const getAllMyAddresses=async(req,res)=>{
    try {
        const userId=req.user.id;
        const addresses=await prisma.address.findMany({where:{userId},
        orderBy:{createdAt:'asc'}})

        if(!addresses){
            return res.status(404).json({message:"You have no addresses"})
        }
        res.json(addresses)
    } catch (error) {
        console.error("Eroare în funcția getAllMyAddresses:", error);
        res.status(500).json({ message: "A apărut o eroare pe server la preluarea adreselor." });
    }

}

export const updateAddress=async(req,res)=>{
    try {
        const id=req.params.id;
        const userId=req.user.id;
        const data=req.body;
        
        const existingAddress=await prisma.address.findUnique({where:{id,userId}})
        if(!existingAddress){
            return res.status(404).json({message:"Address not found"})
        }

        if(data.isMain===true){
            await prisma.address.updateMany({
                where:{userId,},
                data:{isMain:false}
            })
        }
        if(data.isMain===false && existingAddress.isMain===true){
            const anotherAddress=await prisma.address.findFirst({
                where:{userId,NOT:{id}}
            })
            if(!anotherAddress){
                return res.status(400).json({message:"You must have at least one main address"})
            }
            await prisma.address.update({
                where:{id:anotherAddress.id},
                data:{isMain:true}
            })

        }
        const updatedAddress=await prisma.address.update({
            where:{id},
            data
        })
        res.json({message:"Address updated successfully",updatedAddress
        })

    } catch (error) {
        console.error("Eroare în funcția updateAddress:", error);
        res.status(500).json({ message: "A apărut o eroare pe server la actualizarea adresei." });
    }
    

}

export const deleteAddress=async(req,res)=>{
    try {
        const id=req.params.id;
        const userId=req.user.id;

        const existingAddress=await prisma.address.findUnique({where:{id,userId}})
        if(!existingAddress){
            return res.status(404).json({message:"Address not found"})
        }
        if(existingAddress.isMain===true){
            const anotherAddress=await prisma.address.findFirst({
                where:{userId,NOT:{id}}
        })
            if(anotherAddress){
                await prisma.address.update({
                    where:{id:anotherAddress.id},
                    data:{isMain:true}
                })
            }else{
                return res.status(400).json({message:"You must have at least one main address"})
            }
        }
        await prisma.address.delete({where:{id}})
        res.json({message:"Address deleted successfully"})

    } catch (error) {
        console.error("Eroare în funcția deleteAddress:", error);
        res.status(500).json({ message: "A apărut o eroare pe server la ștergerea adresei." });
        
    }

}

export const getUserAddresses=async(req,res)=>{
    try {
        const {id}=req.params;
        const addresses=await prisma.address.findMany({
            where:{
                userId:id,
            }
        })
        if(!addresses){
            return res.status(400).json({message:"No addresses found"})
        }
        res.json(addresses);
    } catch (error) {
        console.log('error in getUserAddresses');
        res.status(500).json({message:"Server error",error:error.message})
        
    }
}