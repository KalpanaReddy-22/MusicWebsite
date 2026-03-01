import React from 'react'
import { NavLink } from 'react-router-dom'

const HomeSideBar = () => {
    return (
        <section className='w-[16%] border-r-2 border-r-accent flex flex-col gap-4 items-center bg-primary pt-12'>
            <NavLink to='/'  className={'border w-[80%] h-fit  py-2 rounded-md gap-6 text-center text-lg  font-semibold'}>Home</NavLink>
        </section>
      )
}

export default HomeSideBar