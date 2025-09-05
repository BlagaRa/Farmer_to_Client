import React from 'react'
import FarmerSideBar from './FarmerSideBar'
import FarmerProductContent from './FarmerProductContent';
import { useParams } from 'react-router-dom';

function FarmerProfilePage() {
    const {id}=useParams()
  return (
    <div className=' mt-20 w-full min-h-screen bg-[#222831] flex flex-row '>
         <FarmerSideBar id={id} />
          <FarmerProductContent id={id}/>
    </div>
  )
}

export default FarmerProfilePage