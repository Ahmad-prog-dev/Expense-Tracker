import React, { useContext } from 'react'
import { context } from '../context/MainContext'

const AllExpense = () => {
    let {allExpense}= useContext(context);
    let totalMoney = allExpense.length >2 ? (
    allExpense.reduce((pre, cur)=>{
        return pre + parseInt(cur.price)
    },0)
    ): allExpense.length==1?allExpense[0].price: 0
let calCulate=(purpose)=>{
    if(allExpense.length<=0){
        return 0
    }
    let expenses = allExpense.filter((cur, i)=>cur.purpose===purpose).map((cur)=>parseInt(cur.price));
    if(expenses.length<=1){
        return expenses[0]
    }
    const price = expenses.reduce((pre, cur)=>pre+cur);
    return price;
}
    
  return (
    <>
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-5 mt-3">
        <div className="w-[96%] lg:w-[80%] mx-auto py-5 px-3 rounded border border-gray-400">
            <p className="font-bold text-2xl text-green-400">Income</p>
            <p className="text-3xl font-bold text-end text-green-600">{calCulate('income') ||0} </p>
        </div>
        <div className="w-[96%] lg:w-[80%] mx-auto py-5 px-3 rounded border border-gray-400">
            <p className="font-bold text-2xl text-red-400">Expense</p>
            <p className="text-3xl font-bold text-end text-red-600">{calCulate('expense')||0}</p>
        </div>
        <div className="col-span-2 py-5 px-3 rounded border border-gray-400">
            <p className="font-bold text-2xl text-red-500 flex">Total <span className='text-green-600 ml-2'>Balance</span></p>
            <div className="text-end font-bold text-red-600 text-2xl">Rs. {totalMoney}</div>
        </div>
    </div>
    </>
  )
}

export default AllExpense