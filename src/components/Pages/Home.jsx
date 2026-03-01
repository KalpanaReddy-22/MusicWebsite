import React, { useContext } from 'react'
import HomeSideBar from './AlbumComponents/HomeSideBar'
import { Outlet } from 'react-router-dom'
import CustomAudioPlayer from '../Utilities/CustomAudioPlayer'
import { addAlbumContext } from '../SongContext'

const Home = () => {
  let {audioPlayerData}= useContext(addAlbumContext)
  return (
    <section className='w-full h-[90vh] bg-primary flex '>
        <HomeSideBar/>
        <article className='w-[84%] h-full overflow-y-scroll flex flex-col items-center py-16 gap-16' style={{
            scrollbarWidth: 'none'
        }}>
            <Outlet/>
        </article>

        {
          audioPlayerData.length >0 &&
          <section className='absolute bottom-0 w-full'>
           <CustomAudioPlayer tracks={audioPlayerData}/>
          </section>
        }
    </section>
  )
}

export default Home