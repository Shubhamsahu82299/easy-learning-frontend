import React from 'react';
import laptopImg from '../assets/laptop.jpg'; 
const Experts = () => {
  return (
   <div className='max-w-[1240px] mx-auto my-10 p-5 grid md:grid-cols-2 gap-8 items-center justify-center'>
    
    {/* Image Section - Ise center karne ke liye flex aur justify-center lagaya */}
    <div className='flex justify-center items-center'>
        <img 
            src={laptopImg} 
            alt="laptop"
            className="w-[90%] md:w-full h-auto rounded-lg shadow-lg" 
        />
    </div>

    {/* Text Section - Isme text alignment ko center se start kiya mobile par aur left desktop par */}
    <div className='flex flex-col justify-center items-start px-4'>
        <h2 className="text-2xl md:text-3xl font-bold text-indigo-800 mb-3">
            Expert Advice
        </h2>
        <p className="text-gray-700 text-lg leading-relaxed">
            Get your coding questions answered by professionals. Our mentors guide 
            you through every step of your learning journey with real-world projects.
        </p>
        
        <button className='bg-black text-white px-8 py-3 rounded-md mt-6 hover:bg-gray-800 transition-all'>
            Get Started
        </button>
    </div>
</div>
  );
};

export default Experts;
