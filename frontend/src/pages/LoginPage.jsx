import React, { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react'; 
import toast from 'react-hot-toast';
import axios from 'axios';
import { useUserStore } from '../stores/useUserStore';

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false); 
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };
  const {loading,login}=useUserStore()
  const handleSubmit = async(e) => {
    e.preventDefault();
    login(formData);
  }

  return (
    <div className='bg-cover bg-center h-screen flex items-center justify-center bg-zinc-900'>
      <div className='w-[400px] h-[400px] bg-[#EEEEEE] rounded-lg flex flex-col items-center p-10'>
        <h1 className="text-[#393E46] text-center text-[40px] font-bold mb-6">Login</h1>

        {/* Form */}
        <form className='flex flex-col gap-4 w-full'>
          <input className='w-full p-3 border border-gray-300 rounded-[5px]' 
          placeholder='Email'
          onChange={handleChange}
          required
          name="email"
          type="email"

          />

          {/* Password with eye toggle */}
          <div className="relative w-full">
            <input
              type={showPassword ? 'text' : 'password'}
              className="w-full p-3 border border-gray-300 rounded-[5px] pr-10"
              placeholder="Password"
              name='password'
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#393E46]"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </form>

       
        
        <button 
          className={`mt-6 w-full py-3 text-white rounded-lg transition-colors mb-4 flex items-center justify-center gap-2 ${
            loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-[#393E46] hover:bg-[#2e3237]'
          }`}
          onClick={handleSubmit}
          disabled={loading} // Dezactivează butonul când se încarcă
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Loading...
            </>
          ) : (
            'Login'
          )}
        </button>

        <h2 className="text-[18px]">
          Do not have an account?{' '}
          <Link className='text-[#00ADB5]' to='/signup'>Sign up</Link>
        </h2>
      </div>
    </div>
  );
}

export default LoginPage;
