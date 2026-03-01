import React from 'react'
import NavBarContainer from './components/NavBarComponents/NavBarContainer'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const App = () => {
  return (
    <section className='text-white w-full'>
      <Toaster/>
      <NavBarContainer/>
      <Outlet/>
    </section>
    
  )
}

export default App