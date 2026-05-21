import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/ui/Header'

const AppLayout = () => {
  return (
    <div className='text-white'>
    <div className='grid-bg min-h-screen'></div>
      <main className='container mx-auto'>
        <Header />
        <Outlet />
      </main>
      
    </div>
  )
}

export default AppLayout