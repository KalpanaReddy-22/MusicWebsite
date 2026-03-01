import React from 'react'
import Logo from './Logo'
import Menu from './Menu'

const NavBarContainer = () => {
  return (
    <header className='w-full flex justify-between px-10 h-[10vh] bg-secondary text-white items-center text-2xl'>
        <Logo/>
        <Menu/>
    </header>
  )
}

export default NavBarContainer