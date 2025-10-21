import React, {createContext, useState } from 'react'
export const context = createContext()
export const MainContext = ({children}) => {
    let [allExpense, setAllExpense] = useState(JSON.parse(localStorage.getItem('expense'))||[])
  return (
    <context.Provider value={{allExpense, setAllExpense}}>
    {children}
    </context.Provider>
  )
}

