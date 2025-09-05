import React, { useEffect, useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function CreateProductPage() {
  const [categories,setCategories]=useState([])
  useEffect(()=>{
    const fetchCategories=async()=>{
        try {
            const res=await axios.get("http://localhost:3000/api/category");
            setCategories(res.data);
        } catch (error) {
            toast.error(error.message)
        }
    }
    fetchCategories()
  },[])

  const [form, setForm] = useState({
    name: "",
    description: "",
    priceCents: "",
    stock: "",
    categoryId: "", 
    images: ""
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.categoryId) {
      toast.error("Please select a category.");
      return;
    }

    // 1. Pregătim obiectul "payload" cu datele formatate pentru backend
    const payload = {
      name: form.name,
      description: form.description,
      priceCents: Math.round(parseFloat(form.priceCents) * 100), // Conversie din RON în cenți/bani
      stock: parseInt(form.stock, 10), // Conversie în număr
      categoryId: form.categoryId, // `categoryId` este deja ID-ul
      images: [form.images.trim()], // Trimitem ca array
    };
    try {
        await axios.post('http://localhost:3000/api/products',payload,{withCredentials:true});
        toast.success("Product created with success")
        navigate('/')
    } catch (error) {
        toast.error(error.message);
        
    }

    try {
     
      
      console.log("Product Data to be submitted:", form);
      toast.success("Product created successfully!");
      
    } catch (error) {
      toast.error("Could not create the product.");
      console.error(error);
    }
  };

  return (
    <div className='flex min-h-screen justify-center items-center bg-[#222831]'>
      <div className='flex flex-col justify-start items-center bg-[#ffffff] h-auto min-h-[600px] w-[400px] rounded-lg shadow-2xl p-10 gap-10'>
        <h1 className='text-[30px] font-semibold text-[#222831]'>
          Create a new Product
        </h1>
        <form className='flex flex-col items-center gap-5 w-full' onSubmit={handleSubmit}>
          {/* Am redenumit `name` pentru a corespunde cu starea `form` */}
          <input
            name="name"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='Product Name'
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            name="description"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='Description'
            value={form.description}
            onChange={handleChange}
            required
          />
          <input
            name="priceCents"
            type="number" // Este bine să specifici tipul pentru preț și stoc
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='price'
            value={form.priceCents}
            onChange={handleChange}
            required
          />
          <input
            name="stock"
            type="number"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='Stock'
            value={form.stock}
            onChange={handleChange}
            required
          />
          
          {/* --- AICI ESTE DROPDOWN-UL --- */}
          <select
            name="categoryId"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            value={form.categoryId}
            onChange={handleChange}
            required
          >
            {/* O opțiune implicită, dezactivată, pentru a ghida utilizatorul */}
            <option value="" disabled>Select a category</option>
            
            {/* Generează dinamic fiecare opțiune din array-ul de categorii */}
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          
          <input
            name="images"
            className='border border-gray-400 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#00ADB5] text-gray-700'
            placeholder='Image Link'
            value={form.images}
            onChange={handleChange}
            required
          />
          <button
            type="submit"
            className='mt-2 bg-[#00ADB5] text-white py-2 px-6 rounded-lg font-semibold hover:bg-[#00cfc5] transition-all'
          >
            Add new product
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateProductPage;