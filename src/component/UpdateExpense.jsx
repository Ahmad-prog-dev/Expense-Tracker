import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react'
import { useState, useContext} from 'react'
import { context } from '../context/MainContext'
import Swal from 'sweetalert2'

export default function UpdateExpense({data}) {
  let [isOpen, setIsOpen] = useState(false)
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
   }
   let new_expense = allExpense.map((cur,i)=>{
     if(cur.id== data.id){
        return {
            ...cur, ...exp
        }
     }
     return cur;
   })
   setAllExpense(new_expense);
   localStorage.setItem('expense', JSON.stringify(new_expense))
  Swal.fire({
        title: 'Success !',
        text: 'Expense Update Sucessfully...',
        icon:'success',
        confirmButtonText:'OK'
      })
   close()
   setHide(true)
          }catch(error){
              console.error(error.message)
          }
     
      }

  function open() {
    setIsOpen(true)
  }

  function close() {
    setIsOpen(false)
  }

  return (
    <>
        <button className='bg-orange-500 text-white ml-5 px-4 py-1.5 rounded' onClick={open}>Update</button>

      <Dialog open={isOpen} as="div" className="relative z-10 focus:outline-none" onClose={close}>
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white/5 p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="div" className="text-base/7 flex items-center justify-between text-black">
              <h3>Update Expense</h3>
              <button onClick={close}>X</button>
              </DialogTitle>
              <form onSubmit={onSubmitForm}>
            <div className='mb-3'>
                <label htmlFor="price">Price(in rupees)</label>
                <input type="number" id='price' defaultValue={data.price} placeholder='Enter Price' name='price' className="w-full py-2 border border-gray-400 rounded outline-none px-3" required />
            </div>
            <div className='mb-3'>
                <label htmlFor="description">Description</label>
                <textarea type="number" id='description' defaultValue={data.description} required placeholder='Enter Description' name='description' className="w-full py-2 border border-gray-400 rounded outline-none px-3" ></textarea>
            </div>
            <div className='mb-3'>
                <label htmlFor="purpose">Purpose</label>
                <select defaultValue={data.purpose} required className='w-full py-2 border border-gray-400 rounded outline-none px-3' name="purpose" id="description">
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>
            </div>
            <button className="cursor-pointer w-full lg:py-2 bg-indigo-500 rounded-md py-1 text-white">Update Expense</button>
        </form>
            
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  )
}