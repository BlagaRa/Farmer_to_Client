import React, { useEffect } from "react";
import { useCartStore } from "../../stores/useCartStore";
import CartContent from "./CartContent";
import CartSummary from "./CartSummary";
import LoadingSpinner from "../../components/LoadingSpinner";
import { Link } from "react-router-dom";

function CartPage() {
  const { cart, fetchCart } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, []);


  return (
    <div className="mt-20 p-6 min-h-screen">
      {cart && cart.items.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <CartContent cart={cart} />
          <CartSummary cart={cart} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-96 text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-700">Coșul tău este gol</h2>
          <Link
            to="/products"
            className="bg-[#00ADB5] hover:bg-[#008c93] text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            Vezi produsele
          </Link>
        </div>
      )}
    </div>
  );
}

export default CartPage;
