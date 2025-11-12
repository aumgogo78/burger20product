import React from 'react'
import Header from './components/Header'
import Burger from './components/Burger';
import burger from './data/Burger';

const App = () => {
  return (
    <>
      <div className='flex-grow mx-auto px-0'>
        <Header />

        <div className='flex justify-center'>
          <a href="#" className='text-5xl mt-8 hover:scale-125 hover:transition '>MENU</a>
        </div>
        <div className='grid grid-cols-4'>
          {burger.map((burger) => (
            <div className='flex justify-center mt-8' key={burger.id}>
              <Burger img={burger.img} name={burger.name} desc={burger.desc} price={burger.price} />
            </div>
          ))}
        </div>

      </div>
    </>
  )
}

export default App
