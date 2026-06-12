import React from 'react'
import Card from '../Card/Card'
import { useNavigate } from 'react-router';

const TrendingApp = ({data}) => {
  const fristEightData = data.slice(0,8);
  const navigate = useNavigate();
  return (
    <div className='w-10/12 mx-auto'>
      {/* Heading */}
      <div className='text-center'>
        <h1 className='text-5xl font-extrabold text-gray-900 my-5'>Trending Apps</h1>
        <p className='text-gray-500 my-5'>Explore All Trending Apps on the Market Developed By us</p>
      </div>
      {/* Card Box */}
      <div className='grid grid-cols-4 gap-4 my-10 '>
        {fristEightData.map(card => <Card card = {card}></Card>)}
      </div>
      {/* btn */}
      <div className='flex justify-center items-center'>
        <button className='btn' onClick={()=> {navigate('/apps')}}>Show All</button>
      </div>
    </div>
  )
}

export default TrendingApp