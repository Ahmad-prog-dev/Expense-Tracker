import React from 'react'
import Navbar from './component/Navbar'
import AddExpense from './component/AddExpense'
import AllExpense from './component/AllExpense'
import ListExpense from './component/ListExpense'

const App = () => {
  
  return (
   <>
   <Navbar/>
  <main className='w-[80%] mx-auto'>
     <AddExpense/>
     <AllExpense/>
     <ListExpense/>
  </main>
   </>
  )
}
export default App
