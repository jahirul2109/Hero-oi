import React from 'react'
import { useLoaderData, useParams } from 'react-router'
import cardImg from '../../assets/demo-app-4.webp'

const AppDetails = () => {
    const data = useLoaderData();
    const { id } = useParams()
    const covertedId = parseInt(id)
    const singleData = data.find(app => app.id === covertedId);
    console.log(typeof id)
    return (
        <div className='min-h-screen flex-1 w-11/12 mx-auto'>
            <div className="hero bg-base-200 flex  ">
                <div className="hero-content flex-col lg:flex-row">
                    <img
                        src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
                        className="max-w-sm rounded-lg shadow-2xl"
                    />
                    <div>
                        <div>
                            <h1>{`AppsName`}</h1>
                            <p>Developed by : {}</p>
                        </div>
                        <div className='flex justify-center gap-10'>
                            <div>
                                <h1>Download</h1>
                                <h1 className='text-3xl font-extrabold'>8M</h1>
                            </div>
                            <div>
                                <h1>Average Rating</h1>
                                <h1 className='text-3xl font-extrabold'>4.9</h1>
                            </div>
                            <div>
                                <h1>Review</h1>
                                <h1 className='text-3xl font-extrabold'>57K</h1>
                            </div>
                        </div>
                        <button className="btn btn-primary">{`Install Now (${singleData.size}MB)`}</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AppDetails