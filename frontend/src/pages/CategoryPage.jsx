import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

function CategoryPage({ user }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  // Fetch category + products
  useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/category/${id}`);
        setCategory(res.data);
        setFilteredProducts(res.data.products); // inițial toate produsele
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Server error");
      } finally {
        setLoading(false);
      }
    };
    fetchCategory();
  }, [id]);

  // Fetch all categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/category");
        setCategories(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  const handleAddToCart = async (product) => {
    try {
      await axios.post(
        "http://localhost:3000/api/cart",
        { productId: product.id, quantity: 1 },
        { withCredentials: true }
      );
      toast.success("Product added to cart");
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const handleSearch = () => {
    if (!searchTerm) {
      setFilteredProducts(category.products);
      return;
    }
    const filtered = category.products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!category) return <div>Category not found</div>;

  return (
    <div className="mt-20 bg-[#222831] min-h-screen p-7">
      {/* --- Search produse --- */}
      <div className="flex justify-center items-center mb-8 gap-2">
        <input
          type="text"
          placeholder="Caută produs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 rounded-lg border border-gray-400 focus:outline-none focus:ring-2 focus:ring-[#00ADB5] w-1/3"
        />
        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-[#00ADB5] hover:bg-[#00cfc5] text-white font-semibold rounded-lg transition"
        >
          Search
        </button>
      </div>

      {/* --- Categorii pe mijloc --- */}
      <div className="flex justify-center flex-wrap gap-4 mb-10">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="cursor-pointer px-6 py-3 bg-[#393E46] text-white rounded-lg hover:bg-[#00ADB5] transition"
            onClick={() => navigate(`/category/${cat.id}`)}
          >
            {cat.name}
          </div>
        ))}
      </div>

      {/* --- Produsele filtrate --- */}
      <h1 className="text-3xl font-bold text-white mb-6">{category.name}</h1>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 justify-items-center">
        {filteredProducts.length !== 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="shadow-2xl flex flex-col rounded-2xl bg-[#393E46] overflow-hidden max-w-xl w-full border border-[#31363a] hover:scale-[1.035] hover:border-[#00ADB5] transition duration-200"
              style={{ minHeight: 500, maxHeight: 650 }}
            >
              {/* User info */}
              <div className="flex items-center gap-4 p-5 border-b border-[#31363a] bg-[#353B46]">
                <img
                  src={
                    product.user?.avatarImage ||
                    "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg"
                  }
                  alt="Farmer avatar"
                  className="w-11 h-11 rounded-full border-2 border-[#00ADB5] object-cover bg-[#232A34]"
                />
                <div className="flex flex-col">
                  <span className="font-semibold text-[#00ADB5] text-md leading-5">
                    {product.user?.firstName} {product.user?.lastName}
                  </span>
                  <span className="text-xs text-gray-400">
                    Farmer score: <b>{product.user?.score || 0}</b>
                  </span>
                </div>
              </div>

              {/* Product image */}
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-48 max-h-48 object-cover rounded-t-none"
                style={{ background: "#222831" }}
              />

              {/* Product info */}
              <div className="p-8 flex flex-col flex-1">
                <h2 className="text-2xl text-gray-100 font-bold mb-3">{product.name}</h2>
                <p className="text-base text-[#ffffff] mb-6 line-clamp-3">{product.description}</p>
                <div className="flex justify-between items-center mt-auto">
                  <span className="font-bold text-[#00ADB5] text-2xl">
                    {(product.priceCents / 100).toFixed(2)} lei
                  </span>
                  {user?.role !== "FARMER" && (
                    <button
                      className="ml-2 px-5 py-2 bg-[#00ADB5] hover:bg-[#00cfc5] text-white font-semibold rounded-lg transition-colors duration-150 shadow"
                      onClick={() => handleAddToCart(product)}
                    >
                      Add to Cart
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <h3 className="text-white col-span-full self-center text-lg">No products found</h3>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;
