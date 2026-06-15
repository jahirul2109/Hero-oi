import React from 'react'
import appsImg from '../../../assets/demo-app-3.webp'
import { Link } from 'react-router'
const ShowAllApps = ({ app }) => {
    return (
        <Link to={`/details/${app.id}`}>
            <div className='p-4 shadow-2xl flex text-green-600 flex-col justify-center items-center gap-3 rounded-xl '>
                {/* Img */}
                <div>
                    <img
                        className='w-full rounded-md '
                        src={appsImg} alt={app.image} />

                </div>
                {/* Apps Name and Details */}
                <h1 className='line-clamp-1 font-semibold'>
                    {`${app.title}: ${app.description}`}
                </h1>
                {/* Rating and Download qnt */}
                <div>
                    <h1 className='text-3xl font-bold'>{app.downloads / 10000}M</h1 >
                    <h1 className='text-3xl font-bold'>Rating</h1 >
                </div>
            </div>
        </Link>
    )
}

export default ShowAllApps