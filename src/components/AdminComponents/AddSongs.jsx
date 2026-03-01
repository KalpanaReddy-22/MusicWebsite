import React, { useContext, useState } from 'react'
import { contextAPI } from '../Context'
import toast from 'react-hot-toast'

const AddSongs = () => {
    let initialSongData={
        songName:"",
        songUrl:"",
        songSingers:"",
        songThumbnail:"",
        songMusicDirector:""
    }

        let [song , setSong] = useState(initialSongData)
        let{
            songName,
            songUrl,
            songSingers,
            songThumbnail,
            songMusicDirector
        }= {song}
        let { albumSongs, setAlbumSongs, uploadOnCloudinary}= useContext(contextAPI)
    let handleChange = async(e) =>{
        let {name, value, type}= e.target
        if(type=='file'){
            //! Handle input type file  
           toast("Loading",{ icon : '⏳'})
           const uploadedFileUrl= await uploadOnCloudinary(e)
           setSong({...song, [name] : uploadedFileUrl})
           toast.success('File Added Successfully')
        }else{
            //! Handle other inputs field
            setSong({...song, [name]: value})
        }
    }
    let handleSubmit =(e) =>{
        e.preventDefault()
        console.log(song);
        setAlbumSongs([...albumSongs, song])
        toast.success("Song Added")
        // console.log('doneeeee');
    }
    return (
        <section className='bg-secondary w-[90%] p-10 '>
            <h2 className='text-2xl underline-offset-4 text-accent underline'>Add Song Details Here</h2>
            <form onSubmit={handleSubmit} className='w-full grid grid-cols-3 gap-x-24 gap-y-20 mt-12'>
            {/* songName */}
                <article className='flex flex-col gap-2 text-lg '>
                    <label htmlFor='songName'>Song Name :</label>
                    <input name='songName' value={songName} id='songName' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
                </article>

            {/* songSingers */}
                <article className='flex flex-col gap-2 text-lg '>
                    <label htmlFor='songSingers'>Song Singers:</label>
                    <input name='songSingers' value={songSingers} id='songSingers' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
                </article>

            {/* songMusicDirector */}
                <article className='flex flex-col gap-2 text-lg '>
                    <label htmlFor='songMusicDirector'>Song Music Director :</label>
                    <input name='songMusicDirector' value={songMusicDirector} id='songMusicDirector' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
                </article>

            {/* songThumbnail */}
                <article className='flex flex-col gap-2 text-lg '>
                    <label htmlFor='songThumbnail'>Song Thumbnail:</label>
                    <input type='file' name='songThumbnail' id='songThumbnail' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
                </article>

            {/* songUrl */}
                <article className='flex flex-col gap-2 text-lg '>
                    <label htmlFor='songUrl'>Song URL:</label>
                    <input type='file' name='songUrl' id='songUrl' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
                </article>
                <article className='flex justify-center py-2'>
                        <button className='px-10 text-2xl bg-accent text-primary font-extrabold tracking-wider font-serif rounded-xl'>Add Song </button>
                </article>
            </form>
        </section>
      )
}

export default AddSongs