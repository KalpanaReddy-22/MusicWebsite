import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { contextAPI } from '../Context'
import { __AUTH } from '../../Backend/Firebase'

const Menu = () => {
  // !how we can use the value ovf context
  let {authUserData,handleLogOut, authProfileData}=useContext(contextAPI)
  console.log("menu component:",authUserData);
  return (
    <section className='flex gap-4'>
        <NavLink to='/' className='px-3 py-1 rounded-md hover:bg-blue-600 '>Home</NavLink>
        {
          authProfileData?.isAdmin===true &&
          <NavLink to='/addAlbum' className='px-3 py-1 rounded-md hover:bg-blue-600'>Admin</NavLink>
        }
        {
          authUserData==null?
          <>
            <NavLink to='/login' className='px-3 py-1 rounded-md hover:bg-blue-600'>Login</NavLink>
            <NavLink to='/register' className='px-3 py-1 rounded-md hover:bg-blue-600'>Register</NavLink>
          </>
          :
          <>
            <NavLink to='/profile' className='px-3 py-1 rounded-md hover:bg-blue-600'>Profile</NavLink>
            <button onClick={handleLogOut} className='cursor-pointer border hover:border-accent border-secondary px-3 py-1 rounded-md '>Logout</button>
            
          </>
        }
        
    </section>
  )
}

export default Menu