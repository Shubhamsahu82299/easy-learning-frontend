import React from 'react'
import { AiOutlineMenu } from "react-icons/ai";
import { MdOutlineClose } from "react-icons/md";
import {useState} from 'react';
import { useEffect } from 'react';
const Header = () => {
    const [toggle,settoggle]=useState(false);
useEffect(() => {
    if (toggle) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}, [toggle]);
  return (
   
<div className="p-4 mx-auto bg-indigo-900 text-white">
  <div className="max-w-[1240px] item-center  p-4 mx-auto flex justify-between  text-xl">
   <div className=' font-bold text-3xl  text-white'>Easy Learning</div>
    <ul className='hidden md:flex justify-between gap-5 '>
        <li>Home</li>
        <li>Resources</li>
        <li>About</li>
        <li>Support</li>
    </ul>
    { !toggle ? <AiOutlineMenu onClick={()=>settoggle(!toggle)} className='md:hidden block m-2' /> :
        <MdOutlineClose  onClick={()=>settoggle(!toggle)}  className='md:hidden block m-2'/>   }
   
  <ul className={`md:hidden flex flex-col pt-10 gap-5 h-screen fixed top-[100px] bg-black/80 backdrop-blur-lg w-full transition-all duration-500 ${toggle ? 'left-0' : 'left-[-100%]'}`}>
    <li className='p-3 text-white  '>Home</li>
    <li className='p-3 text-white  '>Resources</li>
    <li className='p-3 text-white  '>About</li>
    <li className='p-3 text-white  '>Support</li>
</ul>
    
  </div>
</div>
  )
}

export default Header
