import React from 'react'
import { useContext } from 'react';
import { useLocation } from 'react-router-dom'
import { addAlbumContext } from '../../SongContext';
import toast from 'react-hot-toast';

const AlbumDetails = () => {
  let stateData = useLocation();
  let album = stateData.state //! it returns an array
 
  let{
    albumActors,
    albumDescription,
    albumLanguage,
    albumName,
    albumReleaseDate,
    albumThumbnail,
    allSongsData
  }= album

  let {  setSongIndex, isPlaying, setIsPlaying, setAudioPlayerData}= useContext(addAlbumContext)
  let handleSetAudioPlayerData= (index)=>{
    setSongIndex(index)
    setAudioPlayerData(allSongsData)
    setIsPlaying(true)
    toast.success("Enjoy the music")
  }
  return (
    <section className='w-full px-8'>
    <header className='w-full h-[35vh] bg-secondary flex items-center'>
      <article className='h-full w-[30%] flex items-center justify-center'>
        <img src={albumThumbnail} className='w-[70%] h-[90%] rounded-lg'/>
      </article>
      <aside className='font-semibold  font-mono w-[70%] pr-6'>
          <p className='text-7xl  tracking-widest mb-5 font-serif  text-accent'>
            {albumName.toUpperCase()}</p>
          <p className='pl-3'> By : {albumActors}.</p>
          <p className='text-[1rem] pl-3'>{albumDescription.split(".")[0]}. </p>
          <p className='pl-3'> Released on " {albumReleaseDate} " in {albumLanguage}.</p>
      </aside>
    </header>

    <section className='w-full grid grid-cols-4 text-2xl py-10'>
      <article className='flex justify-start gap-10 px-6'>
        <p className='text-center w-[20%]'>#</p>
        <p className='text-center'>Track</p>
      </article>
      <p className='text-start pl-6'>Song Name</p>
      <p className='text-center'>Singer's Name</p>
      <p className='text-center'>Play/Pause</p>
    </section>

    <section className='flex flex-col gap-6'>
      {
        allSongsData && allSongsData.length >0 &&
        allSongsData.map((song,index)=>{
          return(
            <section className='w-full grid grid-cols-4 text-2xl py-5 border border-secondary items-center hover:bg-secondary rounded-md'>
              <article className='flex justify-start gap-10 px-6 items-center'>
                <p className='text-center w-[20%]'>{index+1}.</p>
                <img src={song.songThumbnail} className='w-20'/>
              </article>
              <p className='text-center pl-6'>{song?.songName}</p>
              <p className='text-center'>{song?.songSingers}</p>
              <p className='text-center cursor-pointer'
              // ! we are using the call back function this time because we are calling the function with arguments and for this we need to call the function if we call the function directly, it will not give you give you the correct answer, because we want to call this function when any user click on this button, so we need to pass the call back function whenever any user click on this button that callback function we call automatically that contains the calling statement that means handleSetAudioPlayerData function we call automatically.
               onClick={()=>handleSetAudioPlayerData(index)}  
              >play</p>   
            </section>
          )
        })
      }
    </section>


    </section>
  )
}

export default AlbumDetails