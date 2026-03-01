import React from 'react'
import ProfileSideBar from './ProfileSideBar'
import { Outlet } from 'react-router-dom'

const ProfileContainer = () => {
  return (
    <section  className='w-full h-[90vh] flex'>
        <ProfileSideBar/>
        <article className='w-[84%] min-h-full flex justify-center items-center  bg-primary'>
            <Outlet/>
        </article>
    </section>
  )
}

export default ProfileContainer