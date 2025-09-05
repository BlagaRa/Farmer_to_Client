import { create } from "zustand";
import axios from "axios";
import { toast } from "react-hot-toast";

export const useCartStore = create((set, get) => ({
  cart: null,
  loading: false,

  fetchCart: async () => {
    set({ loading: true });
    try {
      const res = await axios.get("http://localhost:3000/api/cart", {
        withCredentials: true,
      });
      set({ cart: res.data.cart || null, loading: false });
    } catch (err) {
      console.error("Error fetching cart:", err);
      set({ cart: null, loading: false });
    }
  },

  addItem: async (item) => {
    set({ loading: true });
    try {
      await axios.post(
        "http://localhost:3000/api/cart",
        { productId: item.product.id, quantity: 1 },
        { withCredentials: true }
      );
      await get().fetchCart();
      toast.success("Product added to cart!");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      set({ loading: false });
    }
  },

  removeItem: async (item) => {
    set({ loading: true });
    try {
      await axios.put(
        `http://localhost:3000/api/cart/remove/${item.product.id}`,
        {},
        { withCredentials: true }
      );
      await get().fetchCart();
      toast.success("Product removed from cart!");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      set({ loading: false });
    }
  },

  deleteCart: async () => {
    set({ loading: true });
    try {
      await axios.delete("http://localhost:3000/api/cart", {
        withCredentials: true,
      });
      set({ cart: null });
      toast.success("Cart deleted successfully!");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      set({ loading: false });
    }
  },
  // createOrder:async()=>{
  //   set({loading:true})
  //   try {
  //     await axios.post("http://localhost:3000/api/orders",{

  //     });
  //     toast.success("Order created successfully")
  //   } catch (error) {
  //       toast.error(error.response?.data?.message || error.message);
  //   } finally{
  //     set({loading:false})
  //   }
  // }
}));
