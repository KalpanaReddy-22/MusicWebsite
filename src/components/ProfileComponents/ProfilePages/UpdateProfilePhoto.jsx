import React, { useContext, useState } from 'react'
import { contextAPI } from '../../Context'
import { updateProfile } from 'firebase/auth'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const UpdateProfilePhoto = () => {
    let [photo, setPhoto] = useState('')
    let [photoPreview, setPhotoPreview] = useState(null)

    let { authUserData } = useContext(contextAPI)

    let handleChange = (e) => {
        const file = e.target.files[0]
        setPhoto(file)
        const previewUrl = URL.createObjectURL(file)
        setPhotoPreview(previewUrl)
        toast.success("Check the preview",{ icon : '✅'})
    }

    let navigate = useNavigate()
    let handleSubmit = async (e) => {
        e.preventDefault()

        let formdata = new FormData();
        formdata.append("file", photo);
        formdata.append("upload_preset", "musicWebsite");
        formdata.append("cloud_name", "ddzvywff3");


        toast('Loading..',{ icon: '⏳'});
        try {
            let cloudinaryResponse = await fetch("https://api.cloudinary.com/v1_1/ddzvywff3/upload", {
                method: "POST",
                body: formdata
            })
            let cloudinaryData = await cloudinaryResponse.json()
            await updateProfile(authUserData, { photoURL: cloudinaryData.secure_url })
            setPhoto('');
            setPhotoPreview(null);
            navigate('/profile')

        } catch (error) {
            console.log(error)
        }
        toast.success("Profile Photo Updated successfully")
    }

    return (
        <article className='flex flex-col items-center gap-6'>
            <>
                {
                    photoPreview !== null ?
                        < img src={photoPreview} alt="Preview" className="w-40 h-40 object-cover object-top  rounded-full" />
                        :
                        < img src={authUserData?.photoURL} alt="Preview" className="w-40 h-40 object-cover object-top rounded-full" />
                }

                <p className='text-center text-xl font-semibold tracking-wider'>Preview : Profile Photo</p>
            </>

            <form onSubmit={handleSubmit} className='w-[35vw] h-[25vh] bg-secondary rounded-md flex flex-col gap-3 items-center justify-center shadow-blackAndGray'>
                <label className='w-[80%]'>Choose Profile Photo:</label>
                <input
                    type='file'
                    className='border pl-2 py-2 rounded-sm w-[80%]'
                    onChange={handleChange}
                />
                <button className='px-6 py-1 border rounded-md mt-4 cursor-pointer hover:bg-accent hover:text-primary hover:border-primary hover:font-semibold'>Update</button>
            </form>
        </article>
    )
}

export default UpdateProfilePhoto