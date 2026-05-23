import {useState} from 'react'
import React from 'react'
import Navbar from '../Components/Navbar'
import {useContext} from 'react'
import { useSelector } from 'react-redux'
import Card from '../Components/Card'
import { food_items } from './Food'
import { dataContext } from '../context/UserContext'
import { RxCross2 } from "react-icons/rx";
import Card2 from '../Components/Card2'
import { toast } from 'react-toastify'
import DeliveryForm from '../Components/DeliveryForm'
import OrderHistory from './OrderHistory'

const Home = () => {
  const [showForm,setShowForm]=useState(false)
  let{cate,setCate,input,showCart,setShowCart,showOrderHistory,setShowOrderHistory}=useContext(dataContext)
  
  let items=useSelector(state=>state.cart)
 let subtotal=items.reduce((total,item)=>total+item.qty*item.price,0)
 let deliveryFee=20;
 let taxes=subtotal*0.5/100;
 let total=Math.floor(subtotal+deliveryFee+taxes);

  if(showOrderHistory) {
    return <OrderHistory onBack={() => setShowOrderHistory(false)} />
  }

  return (
    <div className=' bg-gray-50 w-full min-h-screen'>
        <Navbar/>
        <div className='w-full grid grid-cols-2 gap-3 px-2 pt-4 pb-6 lg:flex lg:flex-wrap lg:gap-5 lg:px-5 lg:justify-center lg:items-center lg:pt-8 lg:pb-8 '>
          {cate.length>1?cate.map((item)=>(
          <Card key={item.id} name={item.food_name} image={item.food_image} price={item.price} id={item.id} type={item.food_type}/>
        )):<div className=' text-center text-orange-500 font-semibold text-2xl'>no dish Found...</div>}
    </div>
    <div className={`w-full md:w-[40vw] h-[100%] fixed top-0 right-0 bg-white shadow-xl p-6 transition-all duration-500 flex flex-col items-center overflow-auto z-[100] ${showCart? "translate-x-0": "translate-x-full"}`} >
      <header className='w-[100%] flex justify-between items-center'>
        <span className='text-orange-400 text-[18px] font-semibold'>Order items</span>
        <RxCross2  className=' w-[30px] h-[30px] text-orange-400 text-[18px] font-semibold cursor-pointer hover:text-gray-600' onClick={()=>setShowCart(false)}/>
      </header>
  {items.length>0?<>
      <div className='w-full mt-9 flex flex-col gap-8 '> 
      {items.map((item)=>(
        <Card2 name={item.name} price={item.price} image={item.image} id={item.id} qty={item.qty}/>
      ))}
      </div>
      <div className='w-full border-t-2 border-b-2 border-gray-400 mt-7 flex flex-col gap-2 p-8'> 
       <div className='w-full flex justify-between items-center'>  
        <span className='text-lg text-gray-600 font-semibold'>Subtotal</span>
        <span className='text-orange-400 font-semibold text-lg'>Rs {subtotal}/-</span>
       </div>
       <div className='w-full flex justify-between items-center'>  
        <span className='text-lg text-gray-600 font-semibold'>Delivery Fee</span>
        <span className='text-orange-400 font-semibold text-lg'>Rs {deliveryFee}/-</span>
       </div>
       <div className='w-full flex justify-between items-center'>  
        <span className='text-lg text-gray-600 font-semibold'>Taxes</span>
        <span className='text-orange-400 font-semibold text-lg'>Rs {taxes}/-</span>
       </div>
      </div>
      <div className='w-full flex justify-between items-center p-9'>  
        <span className='text-2xl text-gray-600 font-semibold'>Total</span>
        <span className='text-orange-400 font-semibold text-2xl'>Rs {total}/-</span>
       </div>
       <button className='w-[80%] p-3 bg-orange-500 rounded-lg text-white hover:bg-orange-400 transition-all' onClick={() => setShowForm(true)}> Place Order</button>
       </>:<div className='w-full h-full flex items-center justify-center p-8'>
         <span className='text-2xl text-orange-500 font-semibold'>Your cart is empty</span>
       </div>}
       {showForm && (
  <div className="fixed inset-0 flex items-center justify-center  bg-black bg-opacity-50">
    
    <div className="bg-white p-5 rounded w-80">

      <h2 className="text-lg font-bold mb-3 text-orange-500">Delivery Info</h2>

      <DeliveryForm 
      setShowForm={setShowForm}
      setShowCart={setShowCart}
      />

      <button
        onClick={() => setShowForm(false)}
        className="mt-2 text-red-500"
      >
        Close
      </button>

    </div>
  </div>
)}
    </div>
    </div>
  )
}
export default Home