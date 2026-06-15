import React, { useState } from 'react'
import { useLoaderData } from 'react-router'
import ShowAllApps from './ShowAllApps/ShowAllApps';

const Apps = () => {
  const [search, setSearch] = useState('');
  const data = useLoaderData();
  const filterData = data.filter(book => book.title.toLowerCase().includes(search.toLowerCase()))
  console.log(data)
  return (
    <div className='my-20 w-10/12 mx-auto'>
      <div className='text-center'>
        <h1 className='font-extrabold text-5xl'>Our All Application</h1>
        <p className='text-gray-500'>Explore All Apps on the Market Developed by us . We code for millions</p>
      </div>
      {/* Card Box */}
      <div>
        <div className='flex justify-between items-center'>
          <h1>({filterData.length})Apps Found</h1>
          <input
            onChange={(e) => {
              e.preventDefault();
              setSearch(e.target.value);
            }}
            type="text" placeholder='Sarech' />
        </div>
        <div className='grid grid-cols-4 gap-10 flex-1 min-h-screen '>
          {filterData.map(app => <ShowAllApps app={app}></ShowAllApps>)}
        </div>
      </div>
    </div>
  )
}

export default Apps