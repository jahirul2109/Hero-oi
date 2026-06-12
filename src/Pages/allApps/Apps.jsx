import React from 'react'
import { useLoaderData } from 'react-router'
import ShowAllApps from './ShowAllApps/ShowAllApps';

const Apps = () => {
    const data = useLoaderData();
    console.log(data)
  return (
    <div className='my-20'>
      <div className='text-center'>
        <h1 className='font-extrabold text-5xl'>Our All Application</h1>
        <p className='text-gray-500'>Explore All Apps on the Market Developed by us . We code for millions</p>
      </div>
      {/* Card Box */}
      <div>
      <div className='flex justify-between items-center'>
        <h1>()Apps Found</h1>
        <input type="text" placeholder='Sarech' />
      </div>
      <div className='grid grid-cols-4 gap-4 bg-gray-100'>
        {data.map(app => <ShowAllApps app = {app}></ShowAllApps>)}
      </div>
      </div>
    </div>
  )
}

export default Apps