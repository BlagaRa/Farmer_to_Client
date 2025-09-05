import React, { useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import HomePage from './pages/home/HomePage.jsx'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProfilePage from './pages/profile/ProfilePage'
import ProductsPage from './pages/ProductsPage'
import FarmersPage from './pages/FarmersPage'
import { useUserStore } from './stores/useUserStore.js'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import FarmerProfilePage from './pages/farmers/FarmerProfilePage.jsx'
import CreateAddress from './pages/CreateAddress.jsx'
import CreateProductPage from './pages/CreateProductPage.jsx'
import CartPage from './pages/cart/CartPage.jsx'
import OrdersPage from './pages/OrdersPage.jsx'
import FinancialPage from './pages/FinancialPage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'

function App() {
  const {user,checkAuth,checkingAuth}=useUserStore();
  useEffect(()=>{
    checkAuth();
  },[checkAuth]);
  if(checkingAuth) return <LoadingSpinner/>
  
  return (
    <div className='bg-[#222831] min-h-screen flex flex-col'>
      <Navbar user={user}/>
      <div className='flex-1'>
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/login' element={user?<Navigate to='/'/>:<LoginPage/>}/>
          <Route path='/signup' element={user?<Navigate to='/'/>:<SignupPage/>}/>
          <Route path='/products' element={<ProductsPage user={user}/>}/>
          <Route path='/farmers' element={<FarmersPage/>}/>
          <Route path='/farmers/:id' element={<FarmerProfilePage/>}/>
          <Route path='/profile/:id' element={user?<ProfilePage user={user}/>:<LoginPage/>}/>
          <Route path='/create-address' element={user?<CreateAddress/>:<LoginPage/>}/>
          <Route path='/create-product' element={user && user?.role==='FARMER'?<CreateProductPage/>:<Navigate to='/'/>}/>
          <Route path='/my-cart' element={user?<CartPage/>:<Navigate to='/login'/>}/>
          <Route path='/orders' element={user?<OrdersPage user={user}/>:<Navigate to='/login'/>}/>
          <Route path='/financial' element={user?<FinancialPage user={user}/>:<LoginPage/>}/>
          <Route path='/category/:id' element={<CategoryPage/>}/>
        </Routes>
      </div>
      <Footer />
      <Toaster position="top-right" />
    </div>
  )
}

export default App
