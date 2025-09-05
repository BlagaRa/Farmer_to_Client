import React, { useState } from 'react';
import { Link,useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react'; 
import { useUserStore } from '../stores/useUserStore';

function SignupPage() {
  const [option, setOption] = useState('CLIENT'); 
  const [showPassword, setShowPassword] = useState(false); 
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    phone: '',
    email: '',
    password: '',
  });

  // handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const {signup,loading}=useUserStore();
  const handleSubmit = async (e) => {
  e.preventDefault();
  signup({...formData,role:option});
};


  

  return (
    <div className='bg-cover bg-center h-screen flex items-center justify-center bg-zinc-900'>
      <div className='w-[400px] h-[700px] bg-[#EEEEEE] rounded-lg flex flex-col items-center p-10'>
        <h1 className="text-[#393E46] text-center text-[40px] font-bold mb-6">Sign up</h1>

        {/* Form */}
        <form className='flex flex-col gap-4 w-full' onSubmit={handleSubmit}>
          <input
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            className='w-full p-3 border border-gray-300 rounded-[5px]'
            placeholder='Last name'
            required
          />
          <input
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            className='w-full p-3 border border-gray-300 rounded-[5px]'
            placeholder='First name'
            required
          />
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className='w-full p-3 border border-gray-300 rounded-[5px]'
            placeholder='Phone number'
            required
          />
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            className='w-full p-3 border border-gray-300 rounded-[5px]'
            placeholder='Email'
            required
            type="email"
          />

          {/* Password with eye toggle */}
          <div className="relative w-full">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 border border-gray-300 rounded-[5px] pr-10"
              placeholder="Password"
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

          {/* Submit button */}
          <button
            type="submit"
            className='mt-6 w-full py-3 bg-[#393E46] text-white rounded-lg hover:bg-[#2e3237] transition-colors mb-4'
          >
            {loading?(
              <h>Loading...</h>
            ):(
              <h>Signup</h>
            )}
            
          </button>
        </form>

        {/* Option selector */}
        <div className="flex justify-between w-full mt-2">
          <button
            type="button"
            onClick={() => setOption('FARMER')}
            className={`w-1/2 py-2 mx-1 rounded-lg border ${option === 'FARMER' ? 'bg-[#393E46] text-white' : 'bg-white text-gray-700 border-gray-300'}`}
          >
            I want to sell my products
          </button>
          <button
            type="button"
            onClick={() => setOption('CLIENT')}
            className={`w-1/2 py-2 mx-1 rounded-lg border ${option === 'CLIENT' ? 'bg-[#393E46] text-white' : 'bg-white text-gray-700 border-gray-300'}`}
          >
            I want to buy fresh products
          </button>
        </div>

        <h2 className="text-[18px] mt-4">
          Already have an account?{' '}
          <Link className='text-[#00ADB5]' to='/login'>Login</Link>
        </h2>
      </div>
    </div>
  );
}

export default SignupPage;
