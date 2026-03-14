import React from 'react'
import { ReactTyped } from "react-typed";

const Banner = () => {
  return (
    // 'bg-black' hata diya taaki indigo dikhe, aur h-screen ke saath flex lagaya taaki content center mein rahe
  <div className='bg-indigo-900 w-full text-white flex items-center justify-center 
     h-[350px] pb-[20px] -mt-[30px] pt-[80px]
     md:h-[600px] md:pb-[100px] md:-mt-[50px] pb-[100px] relative z-[-1]'>
      <div className='max-w-[1240px] mx-auto text-center'>
        
        {/* Iska color light gray kiya taaki indigo par saaf dikhe */}
        <div className='text-xl md:text-3xl font-bold text-indigo-300 mb-4'>
          Learn with us
        </div>

        <h2 className='text-5xl md:text-7xl font-bold mb-6'>
          Grow with us
        </h2>

        {/* Typed Effect - setTyped hata diya kyunki uski zarurat nahi hai */}
        <div className='text-2xl md:text-4xl font-semibold italic text-cyan-400'>
          <ReactTyped
            strings={["Web Development", "Data Science", "Digital Marketing"]}
            typeSpeed={40}
            backSpeed={50}
            loop
          />
        </div>

      </div>
    </div>
  )
}

export default Banner