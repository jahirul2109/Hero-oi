import React from 'react'
import { useLoaderData } from 'react-router'
import Hero from '../allApps/Hero/Hero'
import TrendingApp from '../allApps/TrendingApp/TrendingApp'

const Home = () => {
    const data = useLoaderData()
    console.log(data)
  return (
    <div className='max-w-12/12 mx-auto'>
      <Hero></Hero>
      <TrendingApp data = {data}></TrendingApp>
    </div>
  )
}

export default Home