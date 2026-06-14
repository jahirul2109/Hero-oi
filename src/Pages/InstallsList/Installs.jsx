import React from 'react'
import { useOutletContext } from 'react-router'

const Installs = () => {
    const { book } = useOutletContext()
    return (
        <div>
            {book.map(singleData => <div className='w-11/12 my-10 mx-auto'>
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
                                className="btn btn-primary">{`Install Now (${singleData.size}MB)`}</button>
                        </div>
                    </div>
                </div>
            </div>)}
        </div>
    )
}

export default Installs