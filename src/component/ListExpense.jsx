import React, { useContext } from 'react'
import ExpenseCard from './ExpenseCard';
import { context } from '../context/MainContext';
const ListExpense = () => {
    let {allExpense} = useContext(context);
  return (
  <>
  <table className='w-full border table-auto my-10 py-3'>
    <tr>
        <th className='border text-zinc-600 border-gray-300'>No</th>
        <th className='border text-zinc-600 border-gray-300'>Price</th>
        <th className='border text-zinc-600 border-gray-300 hidden lg:block border-t-transparent'>Description</th>
        <th className='border text-zinc-600 border-gray-300'>Purpose</th>
        <th className='border text-zinc-600 border-gray-300'>Action</th>
        </tr>
        <tbody>
            {allExpense && allExpense.length>0 ? <>
            {allExpense.map((cur,i)=>{
                return <ExpenseCard data={cur} no={i+1} key={i}/>
            })}
            </>:<></>}
        </tbody>
    
  </table>
  
  </>
  )
}

export default ListExpense