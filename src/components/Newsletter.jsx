import React from 'react'

const Newsletter = () => {
  return (
   <div className='bg-indigo-900 p-8'>
    <div className='max-w-[1240px] mx-auto grid lg:grid-cols-3 gap-8 py-[50px] items-center'> 
        
        {/* Text Section - 2 Columns on large screens */}
        <div className='lg:col-span-2'>
            <h1 className='text-2xl md:text-4xl font-bold text-white py-2'>
                Want to learn new IT skills?
            </h1>
            <p className='text-indigo-200'>
                Sign up to our newsletter and stay up to date.
            </p>
        </div>

        {/* Input & Button Section - 1 Column on large screens */}
        <div className='my-4'>
            <div className='flex flex-col sm:flex-row items-center justify-between w-full gap-4'>
                <input 
                    type="email" 
                    placeholder='Enter Email' 
                    className='p-3 flex w-full bg-white rounded-md text-black outline-none focus:ring-2 focus:ring-[#00df9a]'
                />
                <button className='bg-[#00df9a] text-black font-bold w-[200px] rounded-md py-3 hover:bg-[#00c588] transition-all active:scale-95'>
                    Notify Me
                </button>
            </div>
            <p className='text-white text-sm mt-4'>
                We care about the protection of your data. Read our{' '}
                <span className='text-[#00df9a] underline cursor-pointer'>Privacy Policy.</span>
            </p>
        </div>
        
    </div>
</div>
  )
}

export default Newsletter
