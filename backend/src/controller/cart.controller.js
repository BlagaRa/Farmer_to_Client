import { PrismaClient } from "@prisma/client"
const prisma=new PrismaClient()

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    const {id:userId,role }= req.user;

    if (role !== "CLIENT") {
      return res.status(403).json({ message: "Only clients can add to cart" });
    }
    const product = await prisma.product.findFirst({
      where: { id: productId, isActive: true },
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found or inactive" });
    }

    if (quantity > product.stock) {
      return res.status(400).json({ message: "Not enough stock" });
    }

    let cart = await prisma.cart.findFirst({
      where: { userId },
      include: { items: true },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: {
          userId,
          farmerId: product.userId, 
        },
      });
    } else {
      if (cart.farmerId && cart.farmerId !== product.userId) {
        return res.status(400).json({
          message:
            "You can only add products from the same farmer to your cart.",
        });
      }

      if (!cart.farmerId) {
        cart = await prisma.cart.update({
          where: { id: cart.id },
          data: { farmerId: product.userId },
        });
      }
    }

    let cartItem = await prisma.cartItem.findFirst({
      where: { cartId: cart.id, productId },
    });

    if (cartItem) {
      const newQuantity = cartItem.quantity + quantity;
      if (newQuantity > product.stock) {
        return res.status(400).json({ message: "Not enough stock" });
      }

      cartItem = await prisma.cartItem.update({
        where: { id: cartItem.id },
        data: {
          quantity: newQuantity,
          pricePerUnit: product.priceCents,
        },
      });
    } else {
      cartItem = await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity,
          pricePerUnit: product.priceCents,
        },
      });
    }

    const items = await prisma.cartItem.findMany({
      where: { cartId: cart.id },
    });

    const totalPriceCents = items.reduce(
      (acc, item) => acc + item.quantity * item.pricePerUnit,
      0
    );

    cart = await prisma.cart.update({
      where: { id: cart.id },
      data: { priceCents:totalPriceCents, updatedAt: new Date() },
      include: { items: true },
    });

    res.status(200).json({ message: "Product added to cart", cart });
  } catch (error) {
    console.log("Error in addToCart:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const getCartProducts = async (req, res) => {
  try {
    const { id: userId, role } = req.user;

    if (role !== "CLIENT") {
      return res.status(403).json({ message: "Only clients can view the cart" });
    }

    // căutăm coșul cu items + produsele aferente
    const cart = await prisma.cart.findFirst({
      where: { userId },
      include: {
        items: {
          include: {
            product: true, // include și datele produsului
          },
          orderBy:{createdAt:'asc'}
        },
      },
    });

    // cazuri posibile
    if (!cart) {
      return res.status(200).json({ message: "Cart is empty", cart: null });
    }

    if (cart.items.length === 0) {
      return res.status(200).json({ message: "Cart is empty", cart: null });
    }

    return res.status(200).json({ cart });
  } catch (error) {
    console.log("Error in getCartProducts:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const removeFromCart=async(req,res)=>{
    try {
        const {id:userId,role }= req.user;

        if (role !== "CLIENT") {
          return res.status(403).json({ message: "Only clients can add to cart" });
        }
        const {productId}=req.params;

        const cart=await prisma.cart.findFirst({
            where:{userId}
        })
        if(!cart){
            return res.status(404).json({message:"Cart not found"})
        }
        const cartItem=await prisma.cartItem.findFirst({
            where:{cartId:cart.id,productId}
        })
        if(!cartItem){
            return res.status(404).json({message:"Product not found in cart"})
        }
        if(cartItem.quantity>1){
            await prisma.cartItem.update({
                where:{id:cartItem.id},
                data:{quantity:cartItem.quantity-1} 
        })
    }    else{
            await prisma.cartItem.delete({
                where:{id:cartItem.id}
            })
        }
        const product=await prisma.product.findFirst({
            where:{id:productId}
        })
        await prisma.cart.update({
            where:{id:cart.id},
            data:{priceCents:cart.priceCents-product.priceCents,}
        })
        res.status(200).json({message:"Product removed from cart"})


    } catch (error) {
        console.log("Error in removeFromCart:", error);
        res.status(500).json({message:"Internal server error"})
    }

}

export const removeAllFromCart=async(req,res)=>{
    try {
        const userId=req.user.id;
        const cart=await prisma.cart.findFirst({
            where:{userId}
        })
        if(!cart){
            return res.status(200).json({message:"Cart is already empty"})
        }
        await prisma.cartItem.deleteMany({
            where:{cartId:cart.id}
        })
        await prisma.cart.delete({
            where:{id:cart.id}
        })
        res.status(200).json({message:"Cart emptied successfully"})
    } catch (error) {
        console.log("Error in removeAllFromCart:", error);
        res.status(500).json({message:"Internal server error"})
        
    }

}


