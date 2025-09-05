import axios from 'axios';
import React, { useEffect, useState } from 'react';

function FarmerProductContent({ id }) {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/products/client/${id}`);
        setProducts(res.data);
      } catch (error) {
        console.log('error in fetch products'+error);
      }
    }
    fetchProducts();
  }, [id]);

  return (
    <div className="flex-[4] m-7 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-items-center">
      {products.length !== 0 ? (
        products.map((product) => (
          <div
            key={product.id}
            className="shadow-2xl flex flex-col rounded-xl bg-[#393E46] overflow-hidden max-w-xs w-full"
            style={{ minHeight: 380, maxHeight: 440 }}
          >
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-48 max-h-48 object-cover rounded-t-xl"
              style={{ background: "#222831" }}
            />
            <div className="p-4 flex flex-col flex-1">
              <h2 className="text-xl text-gray-100 font-semibold mb-2">{product.name}</h2>
              <p className="text-sm text-[#ffffff] mb-4 line-clamp-2">{product.description}</p>
              <div className="flex justify-between items-center mt-auto">
                <span className="font-bold text-[#00ADB5] text-lg">{(product.priceCents / 100).toFixed(2)} lei</span>
                {/* Poți adăuga buton de detalii/procurare aici */}
              </div>
            </div>
          </div>
        ))
      ) : (
        <h3 className="text-white col-span-full self-center">No products Available</h3>
      )}
    </div>
  );
}

export default FarmerProductContent;