import React from 'react'

const Burger = (props) => {
    return (
        <>
            <div className='relative h-140 w-100 max-w-100 bg-white border border-gray-200 rounded-lg shadow-sm'>
                <a href='#'>
                    <img className='pb-3 rounded-t-lg h-80 w-full object-cover object-bottom' src={props.img} alt="" />
                </a>
                <div className='px-5 pb-5'>
                    <a href="#">
                        <h2 className='text-xl font-bold max-h-15 text-gray-800 pb-3'>{props.name}</h2>
                    </a><hr />
                    <a href="#">
                        <p className='text-gray-800 h-25 overflow-y-scroll'>{props.desc}</p>
                    </a><hr />
                </div>

                <div className='flex justify-between items-center w-full px-5 absolute top-125'>
                    <span className='text-gray-800 text-3xl font-bold'>{props.price}$</span>
                    <a href="#" className='text-white bg-blue-600 text-center px-10 py-2 rounded-3xl hover:bg-blue-700 hover:scale-105 focus:ring-4 focus:ring-blue-300'>Order</a>
                </div>

            </div>
        </>
    )
}

export default Burger
