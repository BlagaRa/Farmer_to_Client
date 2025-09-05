import {create} from 'zustand'
import axiosInstance from '../lib/axios.js'
import {toast} from 'react-hot-toast'
import axios from 'axios';


export const useUserStore=create((set,get)=>({
    user:null,
    loading:false,
    checkingAuth:true,
    
    signup:async({lastName,firstName,password,email,role,phone})=>{
        set({loading:true});

        try {
            const res=await axios.post('http://localhost:3000/api/auth/signup',{lastName,firstName,password,email,role,phone},{withCredentials:true})
            set({user:res.data.user,loading:false})
            toast.success("Signup successfully!")

        } catch (error) {
            set({loading:false})
            toast.error(error.response.data.message||'An error ocured')
        }
    },
    login:async({email,password})=>{
        set({loading:true})
        try {
            const res=await axios.post("http://localhost:3000/api/auth/login",{email,password},{withCredentials:true})
            set({user:res.data.user,loading:false})
            toast.success("Login successfully")
        } catch (error) {
            set({loading:false})
            toast.error(error.response.data.message||'An error accured')
        }
    },
    logout:async()=>{
        try {
            await axios.post("http://localhost:3000/api/auth/logout",{},{withCredentials:true})
            set({user:null})
            toast.success("Logout successfully")
        } catch (error) {
            toast.error(error.response.data.message||'An error accured')
        }
    },
    checkAuth: async () => {
        set({ checkingAuth: true })
        try {
            const response = await axios.get("http://localhost:3000/api/auth/profile",{withCredentials:true})
            set({ user: response.data, checkingAuth: false })
        } catch (error) {
            set({ checkingAuth: false, user:null })
        }
    }
    
    


}))