import React from "react";
import { useCartStore } from "../../stores/useCartStore";

function CartContent({ cart }) {
  const { addItem, removeItem, deleteCart } = useCartStore();

  return (
    <div className="md:col-span-2 space-y-4">
      <h1 className="text-2xl font-bold mb-4 text-white">Coșul meu</h1>
      {cart.items.map((item) => (
        <div
          key={item.id}
          className="flex items-center bg-white shadow rounded-xl p-4"
        >
          <img
            src={item.product.images[0]}
            alt={item.product.name}
            className="w-20 h-20 rounded-xl object-cover"
          />
          <div className="ml-4 flex-1">
            <h2 className="text-lg font-semibold">{item.product.name}</h2>
            <p className="text-gray-500">
              {item.quantity} x {(item.product.priceCents / 100).toFixed(2)} RON
            </p>
            <div className="flex items-center space-x-2 mt-2">
              <button
                className="bg-[#00ADB5] text-white font-bold px-3 py-1 rounded-lg hover:bg-[#008c93] transition"
                onClick={() => addItem(item)}
              >
                +
              </button>
              <span className="px-3 py-1 border rounded-lg bg-gray-100">{item.quantity}</span>
              <button
                className="bg-red-500 text-white font-bold px-3 py-1 rounded-lg hover:bg-red-700 transition"
                onClick={() => removeItem(item)}
              >
                -
              </button>
            </div>
          </div>
          <p className="font-bold text-[#00ADB5]">
            {((item.product.priceCents * item.quantity) / 100).toFixed(2)} RON
          </p>
        </div>
      ))}
      <button
        className="bg-red-700 p-2 rounded-lg text-white font-semibold mt-4"
        onClick={deleteCart}
      >
        Delete cart
      </button>
    </div>
  );
}

export default CartContent;
