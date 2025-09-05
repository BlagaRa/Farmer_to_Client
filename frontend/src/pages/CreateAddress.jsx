import axios from 'axios';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function CreateAddress() {
  const [form, setForm] = useState({
    address: "",
    country: "",
    county: "",
    locality: "",
    zipcode: ""
  });
  const navigate=useNavigate()

  // Actualizare state la fiecare input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Pe submit
  const handleSubmit = async() => {
    try {
        await axios.post('http://localhost:3000/api/address',form,{withCredentials:true})
        toast.success("Address created with success")
        navigate('/')
    } catch (error) {
        toast.error("Could not create an address")
        console.log(error)
    }
  };
  

  return (
    <div className='flex min-h-screen justify-center items-center bg-[#222831]'>
      <div className='flex flex-col justify-start items-center bg-[#ffffff] h-[600px] w-[400px] rounded-lg shadow-2xl p-10 gap-10'>
        <h1 className='text-[30px] font-semibold text-[#222831]'>
          Create a new Address
        </h1>
        <form className='flex flex-col items-center gap-5 w-full' onSubmit={handleSubmit}>
          <input
            name="address"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='Address'
            value={form.address}
            onChange={handleChange}
            required
          />
          <input
            name="country"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='Country'
            value={form.country}
            onChange={handleChange}
            required
          />
          <input
            name="county"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='County'
            value={form.county}
            onChange={handleChange}
            required
          />
          <input
            name="locality"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='City'
            value={form.locality}
            onChange={handleChange}
            required
          />
          <input
            name="zipcode"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='Zipcode'
            value={form.zipcode}
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            className='mt-2 bg-[#00ADB5] text-white py-2 px-6 rounded-lg font-semibold hover:bg-[#00cfc5] transition-all'
          >
            Add new Address
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateAddress;