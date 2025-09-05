import { PrismaClient } from "@prisma/client"
const prisma=new PrismaClient()

export const createCategory=async (req,res)=>{
    try {
        const {name}=req.body;
        const newCategory=await prisma.category.create({data:{name:name}})

        if(!newCategory){
            return res.status(400).json({message:"Category was not created"})
        }

        res.json(newCategory);
    } catch (error) {
        console.log("Error is createCategory")
        return res.status(500).json({message:"Server error",error:error.message})
    }
}

export const getCategory=async(req,res)=>{
    try {
        const {id}=req.params;

        const existingCategory = await prisma.category.findUnique({
        where: { id },
        include: {
            products: {
            include: {
                user: true, // aici includem user-ul (farmer-ul)
            },
            },
        },
        });

        if(!existingCategory){
            return res.status(404).json({message:"Category not found"})
        }

        res.json(existingCategory);
    } catch (error) {
        console.log("Error is getCategory")
        return res.status(500).json({message:"Server error",error:error.message})
    }
    
}

export const getAllCategories = async (req, res) => {
  try {
    const existingCategories = await prisma.category.findMany();

    if (existingCategories.length === 0) {
      return res.status(404).json({ message: "No categories found" });
    }

    res.json(existingCategories);
  } catch (error) {
    console.error("Error in getAllCategories:", error);
    return res.status(500).json({ message: "Server error", error: error.message });
  }
};


export const deleteCategory=async(req,res)=>{
    try {
        const {id}=req.params;
        const existingCategory=await prisma.category.findUnique({where:{id}})

        if(!existingCategory){
            return res.status(404).json({message:"Category not found"})
        }
        await prisma.product.update({where:{categoryId:id}})
        await prisma.category.delete({where:{id}})
        res.json({message:"Category deleted successfully"})

    } catch (error) {
        console.log("Error is deleteCategory")
        return res.status(500).json({message:"Server error",error:error.message})
    }
    
}

export const updateCategory=async(req,res)=>{
    try {
        const {id}=req.params;
        const {name}=req.body;

        const existingCategory=await prisma.category.findUnique({where:{id}})

        if(!existingCategory){
            return res.status(404).json({message:"Category not found"})
        }

        const updatedCategory=await prisma.category.update({
            where:{id},
            data:{name}
        })

        res.json(updatedCategory);
    } catch (error) {
        console.log("Error is updateCategory")
        return res.status(500).json({message:"Server error",error:error.message})
    }
}

