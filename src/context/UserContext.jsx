import React, { useState, createContext } from 'react'
import { food_items } from '../Pages/Food'

export const dataContext = createContext()

const UserContext = ({children}) => {
    let[cate,setCate]=useState(food_items)
    let [input,setInput]=useState("")
    let [showCart,setShowCart]=useState(false)
    let [showOrderHistory,setShowOrderHistory]=useState(false)
    let data={
      input,
      setInput,
      cate,
      setCate,
      showCart,
      setShowCart,
      showOrderHistory,
      setShowOrderHistory
    }
  return (
    <div>
        <dataContext.Provider value={data}>
{children}
        </dataContext.Provider>
    </div>
  )
}

export default UserContext