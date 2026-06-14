import React, { useState } from 'react'
import Navbar from '../Componets/Header/Navbar'
import Home from '../Pages/Home/Home'
import Apps from '../Pages/allApps/Apps'
import { data, Outlet } from 'react-router'

const Root = () => {
  const [book, setBook] = useState([])
  const handelInstall = (obj) => {
    const allbook = book.filter(singleBook => singleBook.id !== obj.id);
    const remanig = [...allbook , obj] ;
    setBook(remanig)
  }
  console.log(book)
  return (
    <div className='w-full mx-auto'>
      <Navbar></Navbar>
      <Outlet context={{handelInstall , book}}></Outlet>
    </div>
  )
}

export default Root