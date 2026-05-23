import React, { useContext, useEffect } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { MdHistory } from "react-icons/md";
import { dataContext } from '../context/UserContext';
import { food_items } from '../Pages/Food';
import { useSelector } from 'react-redux';

const Nav = () => {
  let {input,setInput,setCate,setShowCart,setShowOrderHistory}=useContext(dataContext)
  useEffect(()=>{
    let newlist=food_items.filter((item)=>item.food_name.includes(input)||item.food_name.toLowerCase().includes(input))
    setCate(newlist)
  },[input,setCate])
  let items=useSelector(state=>state.cart)
  let orders=useSelector(state=>state.orders)

  return (
    <div className='w-full h-[100px]  flex justify-between items-center px-5 md:px-8'>

     <div className='w-[70px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl'>
     <MdFastfood className='w-[30px] h-[30px] text-orange-500' />
     </div>

     <form className='w-[60%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md md:w-[70%]' onSubmit={(e)=>e.preventDefault()}>
       <IoSearch  className='w-[20px] h-[20px] text-orange-500'/>
       <input type="text" placeholder='Search Items...' className='w-[100%] focus:outline-none text-[16px]' onChange={(e)=>setInput(e.target.value)} value={input}/> 
     </form>

     <div className='flex gap-3 items-center'>
       <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer' onClick={()=>{setShowOrderHistory(true)}} title="View Order History">
        <span className='absolute top-0 right-2 text-orange-500 font-bold text-[18px]'>{orders.length}</span>
        <MdHistory className='w-[30px] h-[30px] text-orange-500' />
       </div>

       <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative cursor-pointer'onClick={()=>{setShowCart(true)}}>
        <span className='absolute top-0 right-2 text-orange-500 font-bold text-[18px]'>{items.length}</span>
        <LuShoppingBag className='w-[30px] h-[30px] text-orange-500' />
       </div>
     </div>

    </div>
  )
}

export default Nav