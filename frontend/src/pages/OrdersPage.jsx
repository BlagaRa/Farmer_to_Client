import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function OrdersPage({ user }) {
  const [orders, setOrders] = useState([]);
  const [statusLoadingId, setStatusLoadingId] = useState(null);

  const statusOptions = [
    "PLACED",
    "ACCEPTED",
    "PREPARING",
    "SHIPPING",
    "DELIVERED",
    "CANCELED",
  ];

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/orders", {
        withCredentials: true,
      });
      setOrders(res.data);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleDeleteOrder = async (order) => {
    try {
      await axios.delete(`http://localhost:3000/api/orders/${order.id}`, {
        withCredentials: true,
      });
      toast.success("Order deleted successfully");
      fetchOrders();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handlePayOrder = async (order) => {
    try {
      await axios.put(
        `http://localhost:3000/api/orders/pay-order/${order.id}`,
        {},
        { withCredentials: true }
      );
      toast.success("Payed with success");
      fetchOrders();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleFarmerStatusChange = async (order, status) => {
    setStatusLoadingId(order.id);
    try {
      await axios.put(
        `http://localhost:3000/api/orders/${order.id}`,
        { status },
        { withCredentials: true }
      );
      toast.success("Status actualizat cu succes!");
      fetchOrders();
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
    setStatusLoadingId(null);
  };

  return (
    <div className="mt-20 min-h-screen flex flex-col px-40 gap-6 p-10">
      {orders.length === 0 ? (
        <p className="mt-20 text-center text-gray-500">Nu există comenzi</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="flex flex-col md:flex-row w-full bg-white rounded-lg border border-[#00ADB5] border-[4px] p-6 gap-6"
          >
            {/* Produse */}
            <div className="flex-2 flex flex-col gap-4">
              {order.orderItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-gray-100 p-4 rounded-lg"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <h3 className="font-semibold">{item.product.name}</h3>
                      <p>
                        {item.quantity} x {(item.unitPrice / 100).toFixed(2)} RON
                      </p>
                    </div>
                  </div>
                  <p className="font-bold text-[#00ADB5]">
                    {((item.unitPrice * item.quantity) / 100).toFixed(2)} RON
                  </p>
                </div>
              ))}
            </div>

            {/* Info comanda */}
            <div className="flex-1 flex flex-col justify-between ml-0 md:ml-6 mt-4 md:mt-0">
              <div className="flex flex-col gap-2">
                <h2 className="font-bold text-xl">Detalii comandă</h2>
                <p>
                  <span className="font-semibold">ID Comandă:</span> {order.id}
                </p>
                <p>
                  <span className="font-semibold">Farmer ID:</span> {order.farmerId}
                </p>
                <p>
                  <span className="font-semibold">Status plată:</span>{" "}
                  {order.isPayed ? (
                    <span className="text-green-600 font-bold">Plătit</span>
                  ) : (
                    <span className="text-red-600 font-bold">Neplătit</span>
                  )}
                </p>
                <p>
                  <span className="font-semibold">Curier:</span> {order.courier}
                </p>
                <p>
                  <span className="font-semibold">Status comandă:</span>{" "}
                  {user?.role === "FARMER" ? (
                    <select
                      className="ml-2 border rounded px-2 py-1"
                      value={order.status}
                      disabled={
                        order.status === "DELIVERED" ||
                        order.status === "CANCELED" ||
                        statusLoadingId === order.id
                      }
                      onChange={e =>
                        handleFarmerStatusChange(order, e.target.value)
                      }
                    >
                      {statusOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span
                      className={`font-bold ${
                        order.status === "PLACED"
                          ? "text-blue-500"
                          : order.status === "CANCELED"
                          ? "text-red-500"
                          : "text-green-500"
                      }`}
                    >
                      {order.status}
                    </span>
                  )}
                </p>
                <p className="font-bold text-lg mt-2">
                  Total: {(order.totalPriceCents / 100).toFixed(2)} RON
                </p>
              </div>
              
              {/* Butoane doar dacă userul e CLIENT */}
              {user?.role === "CLIENT" && (
                <div className="flex gap-2 mt-4">
                  {order.status !== "CANCELED" && (
                    <button
                      className="bg-red-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-red-700 transition"
                      onClick={() => handleDeleteOrder(order)}
                    >
                      Delete
                    </button>
                  )}
                  {!order.isPayed && (
                    <button
                      className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition"
                      onClick={() => handlePayOrder(order)}
                    >
                      Pay
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default OrdersPage;