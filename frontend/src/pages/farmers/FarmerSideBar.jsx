import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link} from "react-router-dom";
import toast from "react-hot-toast";

function FarmerSidebar({ id }) {
  const [addresses, setAddress] = useState([]);
  const [user, setUser] = useState({});


  useEffect(() => {
    const fetchAddresses = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/address/user/${id}`,
        );
        setAddress(response.data);
      } catch (error) {
        toast.error(error.message)
      }
    };
    const fetchAccount = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/account/${id}`,
        );
        setUser(response.data.user); // după cum ai zis, e în .user
      } catch (error) {
        toast.error(error.message)
      }
    }
    fetchAddresses();
    fetchAccount();
  }, [id]); // ← trebuie id aici

  

  return (
    <div className="flex-[1] shadow-xl flex flex-col justify-center">
      <div className="flex-[1] flex flex-col p-10 m-5 shadow-2xl rounded-lg gap-1">
        <img
          src={
            user.avatarImage ||
            "https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg"
          }
          className="w-20 h-20 rounded-full border-solid border-[3px] border-[#00ADB5]"
          alt="avatar"
        />
        <h2 className="text-[#FFFFFF] text-[16px] ">
          {user.firstName} {user.lastName}
        </h2>
        <h2 className="text-[#FFFFFF] text-[14px]">{user.email}</h2>
        <span className="text-[#FFFFFF] text-[14px] text-center bg-green-700 rounded-lg font-semibold ">
          {user.role}
        </span>
      </div>
      <div className="flex-[4]">
        <div className="flex flex-col gap-5 p-5 align-center justify-center cursor-pointer ">
          {addresses.length !== 0 ? (
            addresses.map((address) => (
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
            ))
          ) : (
            <h3 className="text-white text-center">No Addresses available yet</h3>
          )}
        </div>
      </div>
      {/* Poți adăuga restul de butoane aici */}
    </div>
  );
}

export default FarmerSidebar;