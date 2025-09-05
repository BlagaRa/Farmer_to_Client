import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import { useNavigate } from "react-router-dom";

function FarmersPage() {
  const [farmers, setFarmers] = useState([])
    const navigate=useNavigate();

  useEffect(() => {
    const fetchFarmers = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/account/farmers/all-farmers');
        setFarmers(response.data.farmers);
      } catch (error) {
        toast.error("No farmers has been found",error);
      }
    }
    fetchFarmers()
  }, [])

  return (
    <div className="mt-20 bg-[#222831] h-full">
      <div className="py-10 m-7 grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {farmers.map((farmer) => (
          <div
            key={farmer.id}
            className="flex flex-col rounded-lg bg-[#393E46] overflow-hidden cursor-pointer hover:shadow-2xl"
          >
            <img
              src={farmer.avatarImage}
              alt={farmer.firstName + " " + farmer.lastName}
              className=" w-40 h-40  object-cover rounded-full"
            />
            <div className="p-4 flex flex-col flex-1">
              <h2 className="text-lg text-gray-100 font-semibold mb-1">
                {farmer.firstName} {farmer.lastName}
              </h2>
              <p className="text-sm text-[#ffffff] mb-2">{farmer.email}</p>
              <div className="flex justify-between items-center mt-auto">
                <p className="font-bold text-[#ffffff]">Score: {farmer.score}</p>
                
                  <button 
                  className="bg-[#00ADB5] rounded-lg p-2 border-[2px] border-black text-[#ffffff] font-semibold hover:opacity-80"
                  onClick={()=>navigate(`/farmers/${farmer.id}`)}
                  >
                    Vezi profil
                  </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FarmersPage
