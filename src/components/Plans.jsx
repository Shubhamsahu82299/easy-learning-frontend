import React from 'react'
import appimage from '../assets/app.jpg'
const Plans = () => {
  return (
    <div className='py-[50px]'>
      <div className='max-w-[1240px] px-5 md:grid grid-cols-3 gap-5 mx-auto'>
        <div className='shadow-xl hover:scale-105 duration-200 h-[550px]  flex flex-col p-5 items-center gap-3'>
            <img src={appimage} alt="app" className='w-[80%] aspect-square object-cover rounded-lg' />
            <h1 className="font-bold text-xl">App Development</h1>
            <h1 className="font-bold text-xl">₹29999</h1>
            <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores laudantium impedit repellat, minus odio quis!</p>
             <button className='bg-[#00df9a] text-black font-bold w-[200px] rounded-md py-3 hover:bg-[#00c588] transition-all active:scale-95'>
                    Start Trail
                </button>
        </div>
        <div className='shadow-xl hover:scale-105 duration-200 h-[550px]  flex flex-col p-5 items-center gap-3'>
            <img src={appimage} alt="app" className='w-[80%] aspect-square object-cover rounded-lg' />
            <h1 className="font-bold text-xl">App Development</h1>
            <h1 className="font-bold text-xl">₹29999</h1>
            <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores laudantium impedit repellat, minus odio quis!</p>
             <button className='bg-[#00df9a] text-black font-bold w-[200px] rounded-md py-3 hover:bg-[#00c588] transition-all active:scale-95'>
                    Start Trail
                </button>
        </div>
        <div className='shadow-xl hover:scale-105 duration-200 h-[550px]  flex flex-col p-5 items-center gap-3'>
            <img src={appimage} alt="app" className='w-[80%] aspect-square object-cover rounded-lg' />
            <h1 className="font-bold text-xl">App Development</h1>
            <h1 className="font-bold text-xl">₹29999</h1>
            <p className='text-center'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores laudantium impedit repellat, minus odio quis!</p>
             <button className='bg-[#00df9a] text-black font-bold w-[200px] rounded-md py-3 hover:bg-[#00c588] transition-all active:scale-95'>
                    Start Trail
                </button>
        </div>
     
       
      </div>
    </div>
  )
}

export default Plans
