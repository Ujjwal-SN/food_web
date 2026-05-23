import React from 'react'
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { RemoveItem } from '../redux/cartSlice';
import { IncrementQty } from '../redux/cartSlice';
import { DecrementQty } from '../redux/cartSlice';
function Card2({name,id,price,image,qty}) {
  let dispatch = useDispatch()
  return (
    <div className='w-[100%] h-[120px] p-2 shadow-lg  flex justify-between'>
      <div className='w-[60%] h-full  flex gap-5'>
        <div className='w-[60%] h-full overflow-hidden rounded-lg'>
            <img src={image} alt="" className='object-cover'/>
        </div>
        <div className='w-[40%] h-full flex flex-col gap-3'>
            <div className='text-lg text-gray-600 font-semibold'>{name}</div>
            <div className='w-[110px] h-[50px] bg-slate-400 text-xl flex rounded-lg overflow-hidden shadow-lg font-semibold border-2 border-orange-400'>
                <button className='w-[30%] h-full bg-white flex justify-center items-center text-orange-400 hover:bg-gray-200' onClick={()=>{qty>1?dispatch(DecrementQty({id})):1}}>-</button>
                <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center text-orange-400'>{qty}</span>
                <button className='w-[30%] h-full bg-white flex justify-center items-center text-orange-400 hover:bg-gray-200' onClick={()=>dispatch(IncrementQty({id}))}>+</button>
            </div>
        </div>
      </div>
      <div className='flex flex-col justify-start items-end gap-6'>
     <span className='text-xl text-orange-400 font-semibold'>Rs {price}/- </span>
     <RiDeleteBin6Line className='w-[30] h-[30px] text-red-400 cursor-pointer' onClick={()=>dispatch(RemoveItem(id))}/>
      </div>
    </div>
  )
}

export default Card2
