import { PrismaClient } from "@prisma/client"
const prisma=new PrismaClient()

export const createProduct=async(req,res)=>{
    try {
        const {id:userId,role:role}=req.user;
        const {name,priceCents,description,categoryId,stock,images}=req.body;
        
        if(role!=="FARMER"){
            return res.status(403).json({message:"Only farmers can create products"})
        }
        
        const existingProduct=await prisma.product.findFirst({where:{
            name,
            userId:String(userId)
        }})
        
        if(existingProduct){
            return res.status(400).json({message:"Product with this name already exists"})
        }

        if(images.length===0 ||!images || images.length>5){
            return res.status(400).json({message:"Product must have between 1 and 5 images"})
        }
        
        const existingCategory=await prisma.category.findUnique({where:{id:categoryId}})

        if(!existingCategory){
            return res.status(404).json({message:"Category not found"})
        }

        const newProduct=await prisma.product.create({
            data:{
                name,
                priceCents,
                description,
                categoryId,
                stock,
                images,
                userId:String(userId)
            }
        })

        res.json(newProduct);
        

    } catch (error) {
        
        console.log("Error is createProduct")
        return res.status(500).json({message:"Server error",error:error.message})
    }

}

export const getProduct=async(req,res)=>{
    try {
        const {id}=req.params;
        const existingProduct=await prisma.product.findFirst(
            {where:{
                id,
                isActive:true
            }})
        if(!existingProduct){
            return res.status(404).json({message:"Product not found"})
        }
        res.json(existingProduct)
    } catch (error) {
        console.log("Error in getProduct")
        return res.status(500).json({message:"Server error",error:error.message})
        
    } 
}

export const getAllProducts=async(req,res)=>{
    try {
        const existingProducts=await prisma.product.findMany({
            where:{
                isActive:true
            },
            include:{
                user:true
            }
        })
        if(existingProducts.length===0){
            return res.status(404).json({message:"No products found"})
        }
        res.json(existingProducts)
    } catch (error) {
        console.log("Error in getAllProducts")
        return res.status(500).json({message:"Server error",error:error.message})
        
    }
    
}

export const getAllFarmersProducts=async(req,res)=>{
    try {
        const {farmerId}=req.params;
        const existingProducts=await prisma.product.findMany({
            where:{
                userId:farmerId,
                isActive:true
            }
        })
        if(existingProducts.length===0){
            return res.status(404).json({message:"No products found for this farmer"})
        }
        res.json(existingProducts)
    } catch (error) {
        console.log("Error in getAllFarmersProducts")
        return res.status(500).json({message:"Server error",error:error.message})
        
    }
    
}

export const deleteProduct=async(req,res)=>{
    try {
        const {id}=req.params;
        const {id:userId,role:role}=req.user;
        if(role!=="FARMER"){
            return res.status(403).json({message:"Only farmers can delete products"})
        }
       
        const existingProduct=await prisma.product.findUnique({where:{id,userId:String(userId)}})
        if(!existingProduct){
            return res.status(404).json({message:"Product not found"})
        }
        
        await prisma.product.delete({where:{id,userId:String(userId)}})

        res.json({message:"Product deleted successfully"})
    } catch (error) {
        console.log("Error in deleteProduct")
        return res.status(500).json({message:"Server error",error:error.message})
    }

}

export const updateProduct=async(req,res)=>{
    try {
        const {id}=req.params;
        const data=req.body;
        const {id:userId,role:role}=req.user;
        if(role!=="FARMER"){
            return res.status(403).json({message:"Only farmers can update products"})
        }
        const existingProduct=await prisma.product.findUnique({where:{id,userId:String(userId)}})
        if(!existingProduct){
            return res.status(404).json({message:"Product not found"})
        }
        const updatedProduct=await prisma.product.update({where:{id,userId:String(userId)},data
        })
        res.json(updatedProduct)

    } catch (error) {
        
        console.log("Error in updateProduct")
        return res.status(500).json({message:"Server error",error:error.message})
    }

}

export const getAllMyProducts=async(req,res)=>{
    try {
        const {id,role}=req.user;
        if(role!=="FARMER"){
            return res.status(403).json({message:"Only farmers can access their products"})
        }
        const existingProducts=await prisma.product.findMany({where:{userId:String(id)}})
        if(existingProducts.length===0){
            return res.status(404).json({message:"You have no products"})
        }
        res.json(existingProducts)
    } catch (error) {
        console.log("Error in getAllMyProducts")
        return res.status(500).json({message:"Server error",error:error.message})
    }
}