import axios from "axios";
import React, { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";

function CategoriesSection() {
  const scrollRef = useRef(null);
  const [categories, setCategories] = useState([]);

  // Lista dublată pentru scroll infinit
  const loopedCategories = [...categories, ...categories];

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/category', { withCredentials: true });
        setCategories(res.data);
      } catch (error) {
        console.error('Error fetching categories', error);
      }
    };
    fetchCategories();
  }, []);

  // Scroll infinit automat fluid
  useEffect(() => {
    if (categories.length === 0) return;

    const scrollContainer = scrollRef.current;
    // Setăm scroll-ul inițial la începutul listei dublate
    scrollContainer.scrollLeft = 0;

    let requestId;
    const speed = 1; // pixels per frame
    const scroll = () => {
      scrollContainer.scrollLeft += speed;
      // Reset scroll când ajunge la jumătatea listei
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      }
      requestId = requestAnimationFrame(scroll);
    };
    requestId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(requestId);
  }, [categories]);

  return (
    <div className="w-full py-20">
      <h2 className="text-center text-3xl font-bold text-white mb-8 px-4 sm:px-0">
        Explore <span className="text-[#00ADB5]">products</span> category
      </h2>

      <div className="relative w-full">
        <div
          ref={scrollRef}
          className="flex overflow-x-hidden space-x-6 py-4 px-4 sm:px-0"
        >
          {loopedCategories.map((cat) => (
            <Link to={`/category/${cat.id}`}>
                <div
                key={cat.id}
                className="flex-none w-52 rounded-2xl shadow-2xl bg-white/20 backdrop-blur-md border border-white/30 hover:shadow-2xl transition-transform duration-300 transform hover:-translate-y-3 active:scale-95 cursor-grab active:cursor-grabbing"
                style={{ boxShadow: "0 8px 32px 0 rgba(31,38,135,0.16)" }}
                >
                <div className="w-full h-40 overflow-hidden rounded-t-2xl">
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-4 text-center">
                    <h3 className="text-lg font-semibold text-white">{cat.name}</h3>
                </div>
                </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CategoriesSection;
