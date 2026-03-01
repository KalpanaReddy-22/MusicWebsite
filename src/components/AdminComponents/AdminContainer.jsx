import React from 'react'
import AdminSideBar from './AdminSideBar'
import AddAlbum from './AddAlbum'
import AddSongs from './AddSongs'

const AdminContainer = () => {
  return (
    <section className='w-full h-[90vh] bg-primary flex '>
        <AdminSideBar/>
        <section className='w-[84%] h-full overflow-y-scroll flex flex-col items-center py-16 gap-16' style={{
            scrollbarWidth: 'none'
        }}>
            <AddAlbum/>
            <AddSongs/>
        </section>
    </section>
  )
}

export default AdminContainer