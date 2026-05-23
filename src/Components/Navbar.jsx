import React, { useContext, useEffect, useState } from 'react'
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { LuShoppingBag } from "react-icons/lu";
import { MdHistory } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { FiUser } from "react-icons/fi";
import { LuClipboardList } from "react-icons/lu";
import { AiOutlineGift } from "react-icons/ai";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { MdLogout } from "react-icons/md";
import { dataContext } from '../context/UserContext';
import { food_items } from '../Pages/Food';
import { useSelector } from 'react-redux';
import Categories from '../Category'

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  let { input, setInput, setCate, setShowCart, setShowOrderHistory } = useContext(dataContext)

  useEffect(() => {
    let newlist = food_items.filter((item) =>
      item.food_name.includes(input) || item.food_name.toLowerCase().includes(input)
    )
    setCate(newlist)
  }, [input, setCate])

  let items = useSelector(state => state.cart)
  let orders = useSelector(state => state.orders)

  const handleCategoryFilter = (category) => {
    if (category === "All") {
      setCate(food_items)
    } else {
      let newList = food_items.filter((item) => item.food_category === category)
      setCate(newList)
    }
  }

  return (
    <>
      {/* Main Navbar */}
      <div className='sticky top-0 z-50 bg-white shadow-md'>
        {/* Top Row */}
        <div className='w-full px-4 py-3 md:px-6 md:py-4 flex justify-between items-center'>
          {/* Logo Section */}
          <div className='flex items-center gap-2'>
            <div className='w-12 h-12 bg-orange-500 rounded-lg flex justify-center items-center shadow-lg hover:shadow-xl transition-shadow'>
              <MdFastfood className='w-7 h-7 text-white' />
            </div>
            <div className='hidden sm:block'>
              <h1 className='text-xl md:text-2xl font-bold text-gray-800'>Foodie</h1>
              <p className='text-xs text-gray-500'>Me&You</p>
            </div>
          </div>

          {/* Right Icons */}
          <div className='flex items-center gap-3'>
            {/* Order History Button */}
            <button
              onClick={() => setShowOrderHistory(true)}
              className='relative w-12 h-12 md:w-14 md:h-14 bg-white rounded-lg flex justify-center items-center shadow-md hover:shadow-lg hover:bg-orange-50 transition-all duration-200'
              title="Order History"
              aria-label="View order history"
            >
              <MdHistory className='w-6 h-6 md:w-7 md:h-7 text-orange-500' />
              {orders.length > 0 && (
                <span className='absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center'>
                  {orders.length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={() => setShowCart(true)}
              className='relative w-12 h-12 md:w-14 md:h-14 bg-white rounded-lg flex justify-center items-center shadow-md hover:shadow-lg hover:bg-orange-50 transition-all duration-200'
              title="View Cart"
              aria-label="View shopping cart"
            >
              <LuShoppingBag className='w-6 h-6 md:w-7 md:h-7 text-orange-500' />
              {items.length > 0 && (
                <span className='absolute -top-2 -right-2 bg-orange-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse'>
                  {items.length}
                </span>
              )}
            </button>

            {/* Menu Button */}
            <button
              onClick={() => setShowMenu(!showMenu)}
              className='w-12 h-12 md:w-14 md:h-14 bg-white rounded-lg flex justify-center items-center shadow-md hover:shadow-lg hover:bg-orange-50 transition-all duration-200'
              title="Menu"
              aria-label="Toggle menu"
            >
              <GiHamburgerMenu className='w-6 h-6 md:w-7 md:h-7 text-orange-500' />
            </button>
          </div>
        </div>

        {/* Search Bar Row */}
        <div className='w-full px-4 pb-4 md:px-6 md:pb-4'>
          <div className='relative w-full'>
            <IoSearch className='absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400' />
            <input
              type="text"
              placeholder='Search for food& dishes...'
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className='w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:bg-white transition-all'
            />
          </div>
        </div>

        {/* Category Section */}
        <div className='w-full px-4 pb-4 md:px-6 md:pb-4 border-t border-gray-100'>
          <div className='scroll-smooth scrollbar-hide overflow-x-auto flex gap-2'>
            {Categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryFilter(category.name)}
                className='flex-shrink-0 flex items-center gap-2 px-4 py-2 md:px-6 md:py-2.5 bg-white border-2 border-gray-200 rounded-full font-semibold text-gray-700 text-sm md:text-base hover:border-orange-500 hover:text-orange-500 transition-all duration-200 active:bg-orange-500 active:text-white active:border-orange-500'
              >
                <span className='flex items-center justify-center w-5 h-5 md:w-6 md:h-6'>
                  {React.cloneElement(category.icon, {
                    className: 'w-5 h-5 md:w-6 md:h-6'
                  })}
                </span>
                {category.name.charAt(0).toUpperCase() + category.name.slice(1).replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showMenu && (
        <div className='fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden'>
          <div className='absolute top-24 right-0 w-56 bg-white rounded-lg shadow-xl p-4 m-2'>
            <button className='w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors'>
              <FiUser className='w-5 h-5' />
              <span>Profile</span>
            </button>
            <button className='w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors'>
              <LuClipboardList className='w-5 h-5' />
              <span>Orders</span>
            </button>
            <button className='w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors'>
              <AiOutlineGift className='w-5 h-5' />
              <span>Offers</span>
            </button>
            <button className='w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors'>
              <AiOutlineQuestionCircle className='w-5 h-5' />
              <span>Help & Support</span>
            </button>
            <hr className='my-2' />
            <button className='w-full flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors'>
              <MdLogout className='w-5 h-5' />
              <span>Logout</span>
            </button>
          </div>
          <div className='absolute inset-0' onClick={() => setShowMenu(false)} />
        </div>
      )}
    </>
  )
}

export default Navbar
