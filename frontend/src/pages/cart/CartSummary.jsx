import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { useCartStore } from "../../stores/useCartStore";

function CartSummary({ cart }) {
  const [courier, setCourier] = useState("CARGUS");
  const total = cart ? cart.priceCents / 100 : 0;
  const shipping = total < 200 && total > 0 ? 10 : 0;
  const grandTotal = total + shipping;
    const { fetchCart } = useCartStore();
  
  const handleCreateOrder = async () => {
    try {
        await axios.post("http://localhost:3000/api/orders/",{
            courier
        },{withCredentials:true})
        toast.success("Order created successfully")
    } catch (error) {
        toast.error(error.message)
    }
    fetchCart();
    
  };

  return (
    <div className="bg-white shadow rounded-xl p-6 h-fit">
      <h2 className="text-xl font-bold mb-4">Sumar comandă</h2>

      <label className="block mb-2 text-sm font-medium">Alege curier</label>
      <select
        value={courier}
        onChange={(e) => setCourier(e.target.value)}
        className="w-full border rounded-lg p-2 mb-4 focus:ring-2 focus:ring-[#00ADB5]"
      >
        <option value="CARGUS">Cargus</option>
        <option value="SAMEDAY">Sameday</option>
        <option value="FAN_COURIER">Fan Courier</option>
      </select>

      <div className="space-y-2 text-gray-700">
        <div className="flex justify-between">
          <span>Produse:</span>
          <span>{total.toFixed(2)} RON</span>
        </div>
        <div className="flex justify-between">
          <span>Transport:</span>
          <span>
            {shipping === 0 ? "Gratuit" : `${shipping.toFixed(2)} RON`}
          </span>
        </div>
        <div className="flex justify-between font-bold text-lg border-t pt-2">
          <span>Total:</span>
          <span className="text-[#00ADB5]">{grandTotal.toFixed(2)} RON</span>
        </div>
      </div>

      <button
        className="mt-6 w-full bg-[#00ADB5] hover:bg-[#008c93] text-white font-bold py-2 rounded-xl transition"
        onClick={() => handleCreateOrder()}
      >
        Plasează comanda
      </button>
    </div>
  );
}

export default CartSummary;
