import React, { useState } from 'react'
import { useLoaderData, useOutletContext, useParams } from 'react-router'
import cardImg from '../../assets/demo-app-4.webp'
import Charts from './Charts';

const AppDetails = () => {
    const { handelInstall, book } = useOutletContext();
    const data = useLoaderData();
    const { id } = useParams()
    const covertedId = parseInt(id)
    const singleData = data.find(app => app.id === covertedId);
    const [disable, setDisable] = useState(book.some(singleBook => singleBook.id === singleData.id))
    console.log(typeof id)
    return (
        <div className='min-h-screen flex-1'>
            <div className='w-11/12 mx-auto'>
                <div className="hero bg-base-200 flex  ">
                    <div className="hero-content flex-col lg:flex-row">
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
                            className="max-w-sm rounded-lg shadow-2xl"
                        />
                        <div>
                            <div>
                                <h1>{`AppsName`}</h1>
                                <p>Developed by : {singleData.companyName}</p>
                            </div>
                            <div className='flex justify-center gap-10'>
                                <div>
                                    <h1>Download</h1>
                                    <h1 className='text-3xl font-extrabold'>{(singleData.downloads / 100000)}M</h1>
                                </div>
                                <div>
                                    <h1>Average Rating</h1>
                                    <h1 className='text-3xl font-extrabold'>{singleData.ratingAvg}</h1>
                                </div>
                                <div>
                                    <h1>Review</h1>
                                    <h1 className='text-3xl font-extrabold'>{(singleData.reviews / 1000).toFixed(1)}k</h1>
                                </div>
                            </div>
                            <button
                                disabled = {disable}
                                onClick={() => {
                                    setDisable(true)
                                    handelInstall(singleData)
                                }}
                                className="btn btn-primary">{`Install Now (${singleData.size}MB)`}</button>
                        </div>
                    </div>
                </div>
            </div>
            <Charts singleData={singleData}></Charts>
        </div>
    )
}

export default AppDetails