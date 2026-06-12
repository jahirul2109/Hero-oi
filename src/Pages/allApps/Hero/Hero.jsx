import React from 'react'
import heroImg from '../../../assets/hero.png'

const Hero = () => {
    return (
        <div className=' py-10 w-full mx-auto '>
            {/* Header */}
            <div className=' w-10/12 flex flex-col gap-4 mx-auto'>
                <div className='text-center'>
                    <h1 className='font-bold text-6xl'>We Build <br /> <span className='font-extrabold text-blue-600'> Productive </span>Apps</h1>
                </div>
                <p className='text-gray-500 text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea non, labore vel quas similique porro  excepturi commodi ullam architecto? <br /> Fugiat sequi rerum aperiam deleniti  sunt consequuntur amet animi in quos.</p>
                <div className='flex gap-3 justify-center'>
                    <button className='btn'>Google Play</button>
                    <button className='btn'>App Store</button>
                </div>
            </div>
            {/* Hero Img */}
            <div className='flex justify-center  w-10/12  mx-auto'>
                <img src={heroImg}
                    className='w-7/12'
                    alt="" />
            </div>
            {/* Users */}
            <div className='flex flex-col gap-5 items-center bg-linear-to-r bg-purple-700 from-purple-500 text-white py-16'>
                <h1 className='text-2xl font-bold '>Trusted By Millions , Built for you </h1>
                <div className='flex gap-x-20'>
                    <div className='text-center'>
                        <p className='text-gray-500'>Total Download</p>
                        <h1 className='text-5xl font-extrabold my-3'>29.9M</h1>
                        <p className='text-gray-500'>21% More then last Month</p>
                    </div>
                    <div className='text-center'>
                        <p className='text-gray-500'>Total Download</p>
                        <h1 className='text-5xl font-extrabold my-3'>29.9M</h1>
                        <p className='text-gray-500'>21% More then last Month</p>
                    </div>
                    <div className='text-center'>
                        <p className='text-gray-500'>Total Download</p>
                        <h1 className='text-5xl font-extrabold my-3'>29.9M</h1>
                        <p className='text-gray-500'>21% More then last Month</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero