import React, { useContext, useState } from 'react'
import toast from 'react-hot-toast'
import { contextAPI } from '../Context'
import { addDoc, collection } from 'firebase/firestore'
import { __DB } from '../../Backend/Firebase'

const AddAlbum = () => {
    let initialAlbumData={
        albumName:'',
        albumLanguage:"",
        albumType:"",
        albumThumbnail:'',
        albumReleaseDate:"",
        albumDescription:"",
        albumActors:'',
    }
    let [albumData, setAlbumData] = useState(initialAlbumData)
    let {
        albumName,
        albumLanguage,
        albumType,
        albumThumbnail,
        albumReleaseDate,
        albumDescription,
        albumActors
    } = {albumData}
    let {uploadOnCloudinary, albumSongs}=useContext(contextAPI)
    let handleChange = async(e) =>{
            let {name, value, type}= e.target
            if(type=='file'){
                //! Handle input type file  
               toast("Loading",{ icon : '⏳'})
               const uploadedFileUrl= await uploadOnCloudinary(e)
               setAlbumData({...albumData, [name] : uploadedFileUrl})
               toast.success('File Added Successfully')
            }else{
                //! Handle other inputs field
                setAlbumData({...albumData, [name]: value})
         }
    }
    let handleSubmit =async (e) =>{
        e.preventDefault()
        if(albumSongs.length >0){
            let payload={...albumData, allSongsData : [...albumSongs]}
            console.log('payload in album :', payload);
            try{
                let albumCollection =collection(__DB, 'albumData')
                await addDoc(albumCollection, payload)
                setAlbumData(initialAlbumData)
                toast.success('Album is added successfully')
               }catch(error){
                   console.error(error)
              }
        }else{
            toast.error('Add one song')
        }
    }
  return (
    <section className='bg-secondary w-[90%] p-10 '>
        <h2 className='text-2xl underline-offset-4 text-accent underline'>Add Album Details Here</h2>
        <form onSubmit={handleSubmit} className='w-full grid grid-cols-3 gap-x-24 gap-y-20 mt-12'>
        {/* albumName */}
            <article className='flex flex-col gap-2 text-lg '>
                <label htmlFor='albumName'>Album Name :</label>
                <input name='albumName' value={albumName} id='albumName' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>

        {/* albumLanguage */}
            <article className='flex flex-col gap-2 text-lg '>
                <label htmlFor='albumLanguage'>Album Language :</label>
                <input name='albumLanguage' value={albumLanguage} id='albumLanguage' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>

        {/* albumType */}
            <article className='flex flex-col gap-2 text-lg '>
                <label htmlFor='albumType'>Album Type :</label>
                <input name='albumType' value={albumType} id='albumType' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>

        {/* albumThumbnail */}
            <article className='flex flex-col gap-2 text-lg '>
                <label htmlFor='albumThumbnail'>Album Thumbnail :</label>
                <input type='file' name='albumThumbnail' id='albumThumbnail' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>

        {/* albumReleaseDate */}
            <article className='flex flex-col gap-2 text-lg '>
                <label htmlFor='albumReleaseDate'>Album Release Date :</label>
                <input name='albumReleaseDate' value={albumReleaseDate} id='albumReleaseDate' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>

        {/*albumActors  */}
            <article className='flex flex-col gap-2 text-lg '>
                <label htmlFor='albumActors'>Album Actors :</label>
                <input name='albumActors' value={albumActors} id='albumActors' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>

        {/* albumDescription */}
            <article className='flex flex-col gap-2 text-lg col-span-2'>
                <label htmlFor='albumDescription'>Album Description - 20 Words* :</label>
                <input name='albumDescription' value={albumDescription} id='albumDescription' onChange={handleChange} className='border focus:border-accent border-white rounded-md outline-0 pl-2 py-1'/>
            </article>

            <article className='flex justify-center py-2'>
                    <button className='px-10 text-2xl bg-accent text-primary font-extrabold tracking-wider font-serif rounded-xl'>Add Album </button>
            </article>
        </form>
    </section>
  )
}

export default AddAlbum