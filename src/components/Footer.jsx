import React from 'react'

const Footer = () => {
  return (
   <div className=" mx-auto bg-indigo-900 text-white grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5 p-5 ">
<div className='font-bold text-3xl p-10 text-white text-center col-span-2 md:col-span-1'>
    Easy Learning
</div>
  <div className='text-blue-100 flex flex-col gap-4'>
   
    <h1 className='text-2xl font-bold text-white mb-2'>Get started</h1> 
 
    <ul className='flex flex-col gap-3'>
        <li className='hover:text-white cursor-pointer transition-all'>Academy</li>
        <li className='hover:text-white cursor-pointer transition-all'>Documentation</li>
        <li className='hover:text-white cursor-pointer transition-all'>Privacy policy</li>
        <li className='hover:text-white cursor-pointer transition-all'>Terms of use</li>
    </ul>
</div>
 <div className='text-blue-100 flex flex-col gap-4'>
    <h1 className='text-2xl font-bold text-white mb-2'>Support</h1> 
    <ul className='flex flex-col gap-3'>
        <li className='hover:text-[#00df9a] cursor-pointer'>Pricing Plans</li>
        <li className='hover:text-[#00df9a] cursor-pointer'>Documentation</li>
        <li className='hover:text-[#00df9a] cursor-pointer'>Guides</li>
        <li className='hover:text-[#00df9a] cursor-pointer'>API Status</li>
    </ul>
</div>
  <div className='text-blue-100 flex flex-col gap-4'>
   
    <h1 className='text-2xl font-bold text-white mb-2'>Company</h1> 
 
    <ul className='flex flex-col gap-3'>
        <li className='hover:text-white cursor-pointer transition-all'>About</li>
        <li className='hover:text-white cursor-pointer transition-all'>Recruitment</li>
        <li className='hover:text-white cursor-pointer transition-all'>Search Trends</li>
        <li className='hover:text-white cursor-pointer transition-all'>Blog</li>
    </ul>
</div>
    
</div>
  )
}

export default Footer
