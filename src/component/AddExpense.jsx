import React, { useContext, useState } from 'react'
import { context } from '../context/MainContext';
import Swal from 'sweetalert2'
const AddExpense = () => {
    let [hide, setHide] = useState(true);
    let {allExpense, setAllExpense} = useContext(context)
    let onSubmitForm= (event)=>{
        event.preventDefault()
        try{
 let formData = new FormData(event.target);
 let price = formData.get('price') || 0;
 let description = formData.get('description') ||''
 let purpose = formData.get('purpose') ||''
 if(!description || price<0 || !purpose){
    alert('Fill all details properly');
    return;
 }
 let exp = {
    price,
    description,
    purpose,
    create_at: new Date(),
    id: Date.now()
 }
 let new_expense = [...allExpense, exp]
 setAllExpense(new_expense);
 localStorage.setItem('expense', JSON.stringify(new_expense))
Swal.fire({
      title: 'Success !',
      text: 'Expense Added Sucessfully...',
      icon:'success',
      confirmButtonText:'OK'
    })
 event.target.reset()
 setHide(true)
        }catch(error){
            console.error(error.message)
        }
   
    }
  return (
    <>
    <div className="flex justify-end"><button onClick={()=>setHide(!hide)} className='px-3 py-2 bg-indigo-500 rounded text-white mt-2 cursor-pointer'>{hide?'Add +':'Close X'}</button></div>
    {!hide && <div className='py-5'>
        <form onSubmit={onSubmitForm}>
            <div className='mb-3'>
                <label htmlFor="price">Price(in rupees)</label>
                <input type="number" id='price' placeholder='Enter Price' name='price' className="w-full py-2 border border-gray-400 rounded outline-none px-3" required />
            </div>
            <div className='mb-3'>
                <label htmlFor="description">Description</label>
                <textarea type="number" id='description' required placeholder='Enter Description' name='description' className="w-full py-2 border border-gray-400 rounded outline-none px-3" ></textarea>
            </div>
            <div className='mb-3'>
                <label htmlFor="description">Purpose</label>
                <select required className='w-full py-2 border border-gray-400 rounded outline-none px-3' name="purpose" id="description">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>
            <button className="cursor-pointer w-full lg:py-2 bg-indigo-500 rounded-md py-1 text-white">Add Expense</button>
        </form>
    </div>}
    </>
  )
}

export default AddExpense