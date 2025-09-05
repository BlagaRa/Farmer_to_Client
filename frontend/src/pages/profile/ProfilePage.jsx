import React from 'react'
import ProfileSidebar from './ProfileSideBar'
import ProductsContent from './ProductsContent';

function ProfilePage({user}) {
    
  return (
    <div className=' mt-20 w-full min-h-screen bg-[#222831] flex flex-row '>
         <ProfileSidebar user={user} />
          <ProductsContent/>
    </div>
  )
}

export default ProfilePage