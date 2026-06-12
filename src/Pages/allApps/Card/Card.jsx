import React from 'react'
import cardImg from "../../../assets/demo-app-1.webp"
import { Link } from 'react-router'
const Card = ({ card }) => {
    return (
        <Link to={`/details/${card.id}`}>
            <div className='p-4 shadow-2xl flex flex-col justify-center items-center gap-3 rounded-xl '>
                {/* Img */}
                <div>
                    <img
                        className='w-full '
                        src={cardImg} alt="" />

                </div>
                {/* Apps Name and Details */}
                <h1>
                    {`Apps Name : Details`}
                </h1>
                {/* Rating and Download qnt */}
                <div>
                    <button>Dwn</button>
                    <button>Rating</button>
                </div>
            </div>
        </Link>
    )
}

export default Card