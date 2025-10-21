// layouts/UserLayout.tsx
import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '@/components/Sidebar'
const UserLayout = () => {
  return (
    <div className='flex h-screen'>
      <Sidebar role='user' />
      <div className='flex-1 overflow-y-auto bg-gray-50 px-[15px]'>
        <Outlet />
      </div>
    </div>
  )
}

export default UserLayout
