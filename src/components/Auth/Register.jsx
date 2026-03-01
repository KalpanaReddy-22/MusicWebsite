import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile } from 'firebase/auth';
import React, { useState } from 'react'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { __AUTH } from '../../Backend/Firebase';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
const Register = () => {
  let initialRegisterUserDetails={
    username:'',
    email:'',
    password:'',
    confirmPassword:''
  }
  // ! step 02:create a state
  let [registerFormData,setRegisterFormData]=useState(initialRegisterUserDetails)
  let[eyeIconVisibility,setEyeIconVisibility]=useState(false)

  let handleEyeIconVisibility=(event)=>{
    setEyeIconVisibility(!eyeIconVisibility)
  }

  // ! destructuring
  let{username,email,password,confirmPassword}=registerFormData
  // ! step-03: link input with state {add the value attribute in the input field with the same keyname of the registerFormData}and provide name attribute in the input fields with the same keyname of the registerFormData as a value of the name attribute.

  // ! attach the onchange function in all the input fields and make a handleChange function.
  let handleChange=(event)=>{
    let{name,value}=event.target
    setRegisterFormData({...registerFormData,[name]:value})
  }

  let navigate=useNavigate()
  
  // ! handleSubmit attach and create
  let handleSubmit=async (event)=>{
    event.preventDefault()
    console.log(registerFormData);
    setRegisterFormData(initialRegisterUserDetails)
    // ! what we want? : create user with email and password
    //  todo: answer=> createUserWithEmailAndPassword, this is the method provided by the firebase
    let userData=await createUserWithEmailAndPassword(__AUTH, email, password)
    console.log(userData.user);

    await updateProfile(userData.user , {
      displayName: username,
      photoURL:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXBNELD15a-c-n8lu4Xw8onqEk-yFOfUiWSw&s'
    })

    await sendEmailVerification(userData.user)
    // console.log("Check your mail, for email verification");
    navigate('/login')
    toast.success('Registered successfully')
  }

  return (
    // ! step-01: creating a form
   <section className='w-full bg-primary h-[90vh] flex  justify-center items-center '>
      
      <form onSubmit={handleSubmit} className='shadow-blackAndGray px-12 rounded-md bg-secondary flex flex-col gap-4 w-[30vw] h-[80vh] justify-center'>
      <h2 className='text-3xl font-bold'>Register Form</h2>
        <article className='flex flex-col gap-2'>
          <label htmlFor='username'>Username</label>
          <input id='username' name='username' value={username} className='border-1 py-1 pl-1 rounded-md ' onChange={handleChange}/>
        </article>
        <article className='flex flex-col gap-2'>
          <label htmlFor='email'>Email</label>
          <input id='email' type='email'name='email' value={email} className='border-1 py-1 pl-1 rounded-md ' onChange={handleChange}/>
        </article>
        <article className='flex flex-col gap-2'>
          <label htmlFor='password'>Password</label>
          <section className='border-1 flex gap-2 rounded-md justify-between items-center px-2'>
            <input id='password' type={eyeIconVisibility==true ? 'text':'password'} name='password' value={password} className='outline-0 py-1 pl-1 rounded-md w-[75%] ' onChange={handleChange}/>
            <span onClick={handleEyeIconVisibility} className='text-2xl'>
              {
               eyeIconVisibility==true ? <FaEye /> : <FaEyeSlash />
              }
            </span>
          </section>
        </article>
        <article className='flex flex-col gap-2'>
          <label htmlFor='confirmPassword'>Conform Password</label>
          
          <input id='confirmPassword' type='password' name='confirmPassword' value={confirmPassword} className='border-1 py-1 pl-1 rounded-md ' onChange={handleChange}/>
        </article>
        <button className='py-1 rounded-md bg-accent text-primary text-xl'>Register</button>
       
      </form>
   </section>
  )
}

export default Register