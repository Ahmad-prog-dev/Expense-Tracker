import React, { useContext } from 'react'
import { context } from '../context/MainContext'
import Swal from 'sweetalert2'
import UpdateExpense from './UpdateExpense';
const ExpenseCard = ({data, no}) => {
  let {allExpense, setAllExpense} = useContext(context);
  let deleteItem = ()=>{
    let new_expense = allExpense.filter((cur, i)=>cur.id != data.id) 
    setAllExpense(new_expense)
   
    Swal.fire({
      title: 'Success !',
      text: 'Expense Deleted',
      icon:'error',
      confirmButtonText:'Cool'
    })
     localStorage.setItem('expense', JSON.stringify(new_expense))
  }
  return (
    <tr>
        <td className='border border-gray-300 py-3 px-3'>{no}</td>
        <td className='border border-gray-300 py-3 px-3 font-bold'>Rs. {data.price}</td>
        <td className='border border-gray-300 py-3 px-3 lg:block hidden'>{data.description}</td>
        <td className={`border border-gray-300 py-3 px-3 text-center`}>{data.purpose==='income' && <span className='px-4 py-1 bg-green-300 text-green-600 rounded font-bold'>{'Income'}</span>} {data.purpose==='expense' && <span className='px-4 py-1 bg-red-300 text-red-600 rounded font-bold'>{'Expense'}</span>}</td>
        <td className='border border-gray-300 py-3 px-3 text-center'><button className='bg-red-500 text-white px-4 py-1.5 rounded' onClick={deleteItem}>Delete</button>
        <UpdateExpense data={data}/>
        </td>
      
    </tr>
  )
}

export default ExpenseCard