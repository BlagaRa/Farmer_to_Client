import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function ProductsPage({user}) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/products");
        setProducts(response.data);
         console.log(response.data);

      } catch (error) {
        console.log("Eroare:", error.message);
      }
    };
    fetchProduct();
  }, []);

  const handleAddToCart = async (product) => {
  try {
    await axios.post("http://localhost:3000/api/cart", {
      productId: product.id,
      quantity: 1, 
    }, { withCredentials: true });

    toast.success("Product added to cart");
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};

  return (
    <div className="mt-20 bg-[#222831] min-h-screen">
      <div className="py-10 m-7 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 justify-items-center">
        {products.length !== 0 ? (
          products.map((product) => (
            <div
              key={product.id}
              className="shadow-2xl flex flex-col rounded-2xl bg-[#393E46] overflow-hidden max-w-xl w-full border border-[#31363a] hover:scale-[1.035] hover:border-[#00ADB5] transition duration-200"
              style={{ minHeight: 500, maxHeight: 650 }}
            >
              {/* --- User (Farmer) info section --- */}
              <div className="flex items-center gap-4 p-5 border-b border-[#31363a] bg-[#353B46]">
                <img
                  src={
                    product.user.avatarImage ||
                    "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg"
                  }
                  alt="Farmer avatar"
                  className="w-11 h-11 rounded-full border-2 border-[#00ADB5] object-cover bg-[#232A34]"
                />
                <div className="flex flex-col">
                  <span className="font-semibold text-[#00ADB5] text-md leading-5">
                    {product.user.firstName} {product.user.lastName}
                  </span>
                  <span className="text-xs text-gray-400">Farmer score: <b>{product.user.score}</b></span>
                </div>
              </div>
              {/* --- Product info section --- */}
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-48 max-h-48 object-cover rounded-t-none"
                style={{ background: "#222831" }}
              />
              <div className="p-8 flex flex-col flex-1">
                <h2 className="text-2xl text-gray-100 font-bold mb-3">{product.name}</h2>
                <p className="text-base text-[#ffffff] mb-6 line-clamp-3">{product.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-bold text-[#00ADB5] text-2xl">
                    {(product.priceCents / 100).toFixed(2)} lei
                  </span>
                  {user?.role!=='FARMER' && 
                    <button
                      className="ml-2 px-5 py-2 bg-[#00ADB5] hover:bg-[#00cfc5] text-white font-semibold rounded-lg transition-colors duration-150 shadow"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  }
                  
                </div>
              </div>
            </div>
          ))
        ) : (
          <h3 className="text-white col-span-full self-center text-lg">
            No products Available
          </h3>
        )}
      </div>
    </div>
  );
}

export default ProductsPage;