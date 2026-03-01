import React, { useContext } from 'react'
import { contextAPI } from '../../Context'
import toast from 'react-hot-toast'
import { deleteUser } from 'firebase/auth'

const DeleteAccount = () => {
    let {authUserData}= useContext(contextAPI)
    let handleDelete= async(e) =>{
        if(authUserData){
            await deleteUser(authUserData)
            toast.success('Account Deleted Successfully')
        }
    }
  return (
    <section className='w-[30vw] bg-secondary flex flex-col py-16  rounded-2xl items-center'>
        <p>Do you really want to Delete your Account? </p>
        <button onClick={handleDelete} className='px-8 py-2 bg-accent rounded-md font-semibold text-lg'>Yes</button>
    </section>
  )
}

export default DeleteAccount