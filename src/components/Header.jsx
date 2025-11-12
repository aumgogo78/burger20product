import React from 'react'

const Header = () => {
  return (
    <>
        <header className='flex justify-between px-30 py-8 bg-gray-500'>
            <a href="" className='text-xl font-bold text-white hover:transition hover:scale-120'>
                BURGER QUEEN
            </a>
            
                <ul className='flex gap-8'>
                    <li className='text-white hover:transition hover:scale-120'><a href="">About Us</a></li>
                    <li className='text-white hover:transition hover:scale-120'><a href="">Contact</a></li>
                    <li className='text-white hover:transition hover:scale-120'><a href="">Menu</a></li>
                    <li className='text-white hover:transition hover:scale-120'><a href="">Home</a></li>
                </ul>
           
        </header>
    </>
  )
}

export default Header
