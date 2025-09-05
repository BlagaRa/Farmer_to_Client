import { Link } from "react-router-dom";
import React from "react";
import { ShoppingCart } from "lucide-react";

function Navbar({ user }) {
  return (
    <nav className="pr-4 w-full h-20 bg-[#393E46] flex items-center px-6 shadow-md shadow-[#00ADB5] z-50 fixed top-0 gap-10">
      {/* Logo și meniul principal */}
      <div className="flex-1 flex items-center gap-8 text-[#FFFFFF] font-medium text-[18px]">
        <Link
          to="/"
          className="text-2xl font-bold hover:text-[#00ADB5] transition-colors"
        >
          Logo
        </Link>
        <Link className="hover:text-[#00ADB5] transition-colors" to="/farmers">
          Farmers
        </Link>
        <Link className="hover:text-[#00ADB5] transition-colors" to="/products">
          Products
        </Link>
        <Link className="hover:text-[#00ADB5] transition-colors" to="/financial">
          Financial
        </Link>
        <Link className="hover:text-[#00ADB5] transition-colors" to="/orders">
          Orders
        </Link>
      </div>

      {/* Search și user */}
      <div className="flex items-center gap-2 flex-1 justify-end mr-4">
        <input
          placeholder="Search..."
          className="p-2 rounded-md w-full max-w-[250px] outline-none focus:ring-2 focus:ring-[#00ADB5] transition"
        />
        {user?.role==='CLIENT' && 
          <Link to="/my-cart">
            <ShoppingCart
              className="
              cursor-pointer size-10 p-2 text-[#00ADB5] 
              hover:text-white  hover:bg-[#00ADB5] 
              hover:rounded-full  
            "
            />
          </Link>
        }
        
        {/* Avatar sau login/signup */}
        {user ? (
          <div className="relative">
            <Link to={`/profile/${user.id}`}>
              <img
                src={
                  user?.avatarImage ||
                  "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg"
                }
                alt="User avatar"
                className="w-10 h-10 rounded-full border-2 border-transparent hover:border-[#00ADB5] transition cursor-pointer"
              />
            </Link>
            {/* aici poți adăuga dropdown la hover dacă vrei */}
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="bg-[#00ADB5] text-white px-4 py-2 rounded-md hover:bg-[#008B8F] transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-[#00ADB5] text-white px-4 py-2 rounded-md hover:bg-[#008B8F] transition"
            >
              Signup
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
