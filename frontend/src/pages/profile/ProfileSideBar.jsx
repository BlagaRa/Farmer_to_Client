import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserStore } from "../../stores/useUserStore";
import toast from "react-hot-toast";

function ProfileSidebar({ user }) {
  const navigate = useNavigate();
  const [addresses, setAddress] = useState([]);
  const { logout } = useUserStore();

  const fetchAddresses = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/api/address",
        { withCredentials: true }
      );
      setAddress(response.data);
    } catch (error) {
      console.log(error.message)
    }
  };
  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      toast.error(err.message);
    }
  };
   const handleChangeMainAddress = async (address) => {
    try {
      // Backend-ul tău ar trebui să se ocupe de a seta celelalte adrese cu isMain: false
      const newMain = !address.isMain;
      await axios.put(
        `http://localhost:3000/api/address/${address.id}`,
        { isMain: newMain },
        { withCredentials: true }
      );
      toast.success("Changed Main address with success");

      fetchAddresses();

    } catch (error) {
    }
  };
  
  

  return (
    <div className="flex-[1] shadow-xl flex flex-col justify-center">
      <div className="flex-[1] flex flex-col p-8 m-5 shadow-2xl rounded-xl gap-4 bg-[#1E1E1E]">
  <img
    src={
      user.avatarImage ||
      "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg"
    }
    className="w-24 h-24 rounded-full border-4 border-[#00ADB5] mx-auto"
    alt="avatar"
  />
  <div className="text-center">
    <h2 className="text-white text-xl font-semibold">{user.firstName} {user.lastName}</h2>
    <p className="text-gray-300 text-sm">{user.email}</p>
  </div>
  <Link to='/financial'>
    <button>
      <div className="mt-4 bg-[#00ADB5] rounded-lg p-3 text-center shadow-md hover:opacity-95">
        <p className="text-white text-sm font-medium">Balance</p>
        <p className="text-white text-lg font-bold">{(user.amountOfMoney / 100).toFixed(2)} RON</p>
      </div>
    </button>
  </Link>
  <span className="text-white text-sm text-center bg-[#00ADB5] rounded-full px-3 py-1 mt-4 font-semibold">
    {user.role}
  </span>
</div>


      <div className="flex-[4]">
        <div className="flex flex-col gap-5 p-5 align-center justify-center cursor-pointer ">
          {
          addresses.length!==0?(
            addresses.map((address) => (
              <button
              key={address.id}
              onClick={()=>handleChangeMainAddress(address)}
              >
            <div
              key={address.id}
              className="flex flex-col shadow-xl rounded-lg justify-center hover:shadow-2xl active:opacity-70"

            >
              <span className="text-[#ffffff] text-[12px]">
                Address: {address.address}
              </span>
              <span className="text-[#ffffff] text-[12px]">
                County: {address.county}
              </span>
              <span className="text-[#ffffff] text-[12px]">
                Locality: {address.locality}
              </span>
              <span className="text-[#ffffff] text-[12px]">
                zipcode: {address.zipcode}
              </span>
              {address.isMain ? (
                <span className="text-green-600">main</span>
              ) : (
                <span className="text-red-800">not main</span>
              )}
            </div>
            </button>
          ))
          ):(
            <h className='text-center text-[#ffffff]'>No Addresses available</h>
          )
          }
        </div>
      </div>
      <div className="flex flex-col items-center gap-3 mt-5 mb-20">
        <Link to="/create-address">
          <button className="h-[50px] w-[130px] bg-[#00ADB5] rounded-lg cursor-pointer">
            Add Address
          </button>
        </Link>
        {user.role==='FARMER'?(
          <Link to="/create-product">
            <button className="h-[50px] w-[130px] bg-[#00ADB5] rounded-lg cursor-pointer">
              Add Product
            </button>
          </Link>
        ):(
          <div></div>
        )}
        
        <Link to="/orders">
          <button className="h-[50px] w-[130px] bg-[#00ADB5] rounded-lg cursor-pointer">
            Orders
          </button>
        </Link>
        
        <button
          onClick={handleLogout}
          className="h-[50px] w-[130px] bg-red-600 rounded-lg cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default ProfileSidebar;