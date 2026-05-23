import React from 'react'
import { useDispatch } from 'react-redux'
import { AddItems } from '../redux/cartSlice'
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { toast } from 'react-toastify';
const Card = ({name,image,id,price,type}) => {
  let dispatch = useDispatch()
return (
  <div className='w-full h-auto lg:w-[300px] lg:h-[400px] bg-white p-3 rounded-lg flex flex-col gap-3 shadow-lg hover:border-2 border-orange-300 '>
      <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
          <img src={image} alt="" className='object-cover '/>
      </div>

        <div className='text-xl font-semibold'>
            {name}
            </div>
            <div className='w-full flex justify-between items-center'>
        <div className='text-lg font-bold text-orange-500'>Rs {price}/-</div>
        <div className='flex justify-center items-center text-orange-500 text-lg font-bold'>{type=== "veg" ? <LuLeafyGreen /> : <GiChickenOven />} <span>{type}</span></div>
    </div>
    <button className='w-full p-3 bg-orange-500 rounded-lg text-white hover:bg-orange-400 transition-all' onClick={() => {dispatch(AddItems({ id:id,name:name,price:price,image:image,qty:1 })); toast.success("Item added to cart!")}}>Add to Cart</button>
    </div>
  )
}

export default Card