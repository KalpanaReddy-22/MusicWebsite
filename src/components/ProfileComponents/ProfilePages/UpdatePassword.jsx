import React, { useContext, useState } from 'react'
import { contextAPI } from '../../Context'
import { updatePassword } from 'firebase/auth'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const UpdatePassword = () => {
    let [newPassword, setNewPassword]=useState('')
    let {authUserData}= useContext(contextAPI)
    let navigate=useNavigate()
    let handleSubmit= async(e)=>{
        e.preventDefault()
        if(newPassword.trim()){
            try{
               await updatePassword(authUserData, newPassword)
               setNewPassword('')
               navigate('/profile')
               toast.success('password is updated successfully')
            }catch(error){
                console.log("error:", error);
            }
        }else{
            toast.error('Enter valid email')
        }
    }
  return (
    <section className='flex justify-center items-center h-[90vh] w-full text-light'>
        <form onSubmit={handleSubmit} className='w-[30vw] bg-secondary flex flex-col items-center justify-center gap-6 px-10 py-8 rounded-xl'>
        <h2 className='font-bold text-2xl mb-4'>Update Password</h2>
                <input  type={'password'} name={'password'} value={newPassword} 
                onChange={(e)=> setNewPassword(e.target.value)} className='border rounded-md pl-1 py-1 w-[80%]'/>
                <button className='px-8 py-2 bg-accent text-primary font-bold rounded-xl'>Update Password</button>    
        </form>
    </section>
  )
}

export default UpdatePassword