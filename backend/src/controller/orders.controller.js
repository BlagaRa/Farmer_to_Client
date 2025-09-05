import { PrismaClient } from "@prisma/client"
const prisma=new PrismaClient()

export const createOrders=async(req,res)=>{
    try {
        const {id:userId,role}=req.user;
        const {courier}=req.body;
        if(role!=="CLIENT") return res.status(403).json({message:"Only clients can create orders"})
        const {cartId}=req.body;
        const cart=await prisma.cart.findFirst({
            where:{id:cartId,userId},
            include:{items:true}
        })


        if(!cart) return res.status(404).json({message:"Cart not found"})
        
            const cartItems=await prisma.cartItem.findMany({where:{cartId:cart.id}})
        if(cartItems.length===0) return res.status(400).json({message:"Cart is empty"})
        
        if(cart.priceCents<20000){
            cart.priceCents+=1000
        }
        const order=await prisma.order.create({
            data:{
                clientId:userId,
                farmerId:cart.farmerId,
                totalPriceCents:cart.priceCents,
                status:"PLACED",
                courier,
                 orderItems: {
                create: cartItems.map((item) => ({
                    productId: item.productId,
                    quantity: item.quantity,
                    unitPrice: item.pricePerUnit, // atenție: la tine în CartItem e pricePerUnit, dar în OrderItem e unitPrice
                })),
                },
                },
                include: { orderItems: true },
            
        })
        await prisma.cartItem.deleteMany({where:{cartId:cart.id}})
        await prisma.cart.delete({where:{id:cart.id}})

        res.status(201).json({message:"Order created",order})

    } catch (error) {
        console.log("Error in createOrders:", error);
        res.status(500).json({message:"Internal server error"})
        
    }
    
    
}

export const getAllOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await prisma.order.findMany({
      where: {
        OR: [
          { clientId: userId },
          { farmerId: userId }
        ]
      },
      include: {
        orderItems: {
          include: {
            product: true, // datele produsului din order item
          }
        }
      },
      orderBy: {
        createdAt: "desc", // optional, cele mai noi comenzi prima dată
      }
    });

    if (!orders || orders.length === 0) {
      return res.status(404).json({ message: "No orders found" });
    }

    res.status(200).json(orders);
  } catch (error) {
    console.log("Error in getAllOrders:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


export const getOrder=async(req,res)=>{
    try {
        const {id}=req.params;
        const userId=req.user.id;
        const order=await prisma.order.findFirst({
            where:{
                id,
                OR:[
                    {clientId:userId},
                    {farmerId:userId}
                ]
            }
        })
        if(!order) return res.status(404).json({message:"Order not found"})
        res.status(200).json(order)
    } catch (error) {
        console.log("Error in getOrder:", error);
        res.status(500).json({message:"Internal server error"})
    }
}



export const deleteOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { id: userId, role } = req.user;

    if (role !== "CLIENT") 
      return res.status(403).json({ message: "Only clients can delete orders" });

    const order = await prisma.order.findFirst({
      where: { id, clientId: userId }
    });

    console.log("UserId:", userId);
    console.log("OrderId:", id);
    console.log("Order found:", order);

    if (!order) return res.status(404).json({ message: "Order not found" });

    if (!["PLACED", "DELIVERED", "CANCELED"].includes(order.status))
      return res.status(400).json({ message: "Only orders with status PLACED, DELIVERED, CANCELED can be deleted" });

    await prisma.orderItem.deleteMany({ where: { orderId: order.id } });
    await prisma.order.delete({ where: { id } });

    res.status(200).json({ message: "Order deleted" });

  } catch (error) {
    console.log("Error in deleteOrder:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}



export const updateOrder=async(req,res)=>{
    try {
        const {id}=req.params;
        const {status}=req.body;
        const {id:userId,role}=req.user;
        console.log(userId)
        if(role==="CLIENT" && status!=="CANCELLED") return res.status(403).json({message:"Clients can only cancel orders"})
        const order=await prisma.order.findFirst({
            where:{id,OR:[{clientId:userId},{farmerId:userId}]}
        })
        if(!order) return res.status(404).json({message:"Order not found"})
        if(order.status==="CANCELLED" || order.status==="DELIVERED") return res.status(400).json({message:"Cannot update order with status CANCELLED or DELIVERED"})
        if(role==="CLIENT" && order.status!=="PLACED") return res.status(400).json({message:"Clients can only cancel orders with status PLACED"})
        if(role==="FARMER" && order.status==="PLACED" && status!=="ACCEPTED") return res.status(403).json({message:"farmers can only change status from PLACED to ACCEPTED"})
        if(role==="FARMER" && order.status==="ACCEPTED" && status==="PREPATING") return res.status(403).json({message:"Farmers can only change status from ACCEPTED to PREPARING"})
        if(role==="FARMER" && order.status==="PREPARING" && status==="SHIPPING") return res.status(403).json({message:"Farmers can only change status from ACCEPTED to PREPARING"})
        if(role==="FARMER" && order.status==="DELIVERED") return res.status(403).json({message:"Farmers cannot update orders with status DELIVERED"})
        const updatedOrder=await prisma.order.update({
            where:{id},
            data:{status,updatedAt:new Date()}
        })
        res.status(200).json({message:"Order updated",updatedOrder})
    } catch (error) {
        console.log("Error in updateOrder:", error);
        res.status(500).json({message:"Internal server error"})
        
    }

}

export const payOrder = async (req, res) => {
  try {
    const { id: clientId, role } = req.user;
    const { orderId } = req.params;

    if (role !== "CLIENT") {
      return res.status(403).json({ message: "Only clients can pay orders" });
    }

    // Găsește comanda
    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.clientId !== clientId)
      return res.status(403).json({ message: "You can only pay your own orders" });
    if (order.isPayed)
      return res.status(400).json({ message: "Order is already paid" });

    // Găsește clientul
    const client = await prisma.user.findUnique({
      where: { id: clientId },
    });
    if (!client) return res.status(404).json({ message: "Client not found" });

    // Verifică dacă are destui bani
    if (client.amountOfMoney < order.totalPriceCents) {
      return res.status(400).json({ message: "Not enough money" });
    }

    // Găsește fermierul
    const farmer = await prisma.user.findUnique({
      where: { id: order.farmerId },
    });

    if (!farmer) return res.status(404).json({ message: "Farmer not found" });

    // Tranzacționează banii
    await prisma.user.update({
      where: { id: clientId },
      data: { amountOfMoney: { decrement: order.totalPriceCents } },
    });

    await prisma.user.update({
      where: { id: order.farmerId },
      data: { amountOfMoney: { increment: order.totalPriceCents } },
    });

    // Marchează comanda ca plătită
    await prisma.order.update({
      where: { id: orderId },
      data: { isPayed: true },
    });

    res.status(200).json({ message: "Order paid successfully" });

  } catch (error) {
    console.log("Error in payOrder:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

