import React from 'react'
import Navbar from '../Componets/Header/Navbar'
import Home from '../Pages/Home/Home'
import Apps from '../Pages/allApps/Apps'
import { Outlet } from 'react-router'

const Root = () => {
  return (
    <div className='w-full mx-auto'>
        <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  )
}

export default Root