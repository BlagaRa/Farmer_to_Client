import React from "react";
import CategoriesSection from "./CategoriesSection";

function HomePage() {
  return (
    <div className="p-10">
      {/* Hero Section */}
      <div className="flex flex-row w-full gap-10 items-center">
  {/* Left: Text */}
  <div className="flex-1 flex flex-col justify-center gap-6">
    <h1 className="text-4xl font-bold text-white leading-snug">
      Do you want to buy <span className="text-[#00ADB5]">high-quality</span> products from 
      <span className="text-[#00ADB5]"> local farmers</span>?
    </h1>
    <p className="text-white text-lg">
      Or are you a <span className="text-[#00ADB5] font-semibold">farmer</span> who wants to sell products directly to consumers? 
      Join our community and take advantage of safe and transparent opportunities!
    </p>
    <div className="flex gap-4 mt-4">
      <button className="bg-[#00ADB5] text-white py-3 px-6 rounded-xl hover:bg-[#008B8F] transition font-semibold">
        Buy Products
      </button>
      <button className="border border-[#00ADB5] text-[#00ADB5] py-3 px-6 rounded-xl hover:bg-[#00ADB5] hover:text-white transition font-semibold">
        Sell Your Products
      </button>
    </div>
  </div>

  {/* Right: Image */}
  <div className="flex-1 flex justify-center items-center">
    <div className="rounded-2xl overflow-hidden shadow-lg">
      <img
        src="https://i.pinimg.com/1200x/76/ba/9d/76ba9d7f368379e839faa110653a0c2c.jpg"
        alt="Local farmer products"
        className="w-full h-auto object-cover"
      />
    </div>
  </div>
</div>


      {/* Categories Section – acum este sub hero */}
      <CategoriesSection />
    </div>
  );
}

export default HomePage;
