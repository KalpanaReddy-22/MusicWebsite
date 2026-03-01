import React, { useContext } from 'react'
import { contextAPI } from '../Context'
import { useNavigate } from 'react-router-dom'

const PrivateRouters = (props) => {
  let {authUserData} = useContext(contextAPI)
  let navigate= useNavigate()
  if(authUserData!== null && window.localStorage.getItem("TOKEN")){
    return <> {props.children} </>
  }else{
    navigate('/login')
  }
}

export default PrivateRouters