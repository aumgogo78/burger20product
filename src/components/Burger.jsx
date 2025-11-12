import React from 'react'

const Burger = (props) => {
    return (
        <>
            <div className='h-135 max-w-90 bg-white border border-gray-200 rounded-lg shadow-sm'>
                <a href='#' className=''>
                    <img className='pb-3 rounded-t-lg h-90 w-full object-cover object-bottom' src={props.img} alt="" />
                </a>
                <div className='px-5 pb-5'>
                    <a href="#">
                        <h2 className='text-xl font-bold text-gray-800'>{props.name}</h2>
                    </a>
                    <a href="#">
                        <p className='text-gray-800 h-20 overflow-y-scroll'>{props.desc}</p>
                    </a>
                    <div className='flex items-center justify-between pt-4'>
                        <span className='text-gray-800 text-3xl'>{props.price}</span>
                        <a href="#" className='text-white bg-blue-600 text-center px-8 py-2 rounded-2xl hover:bg-blue-700 hover:scale-105'>Order</a>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Burger
