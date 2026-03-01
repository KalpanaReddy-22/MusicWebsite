import React, { useContext } from 'react'
import { contextAPI } from '../Context'
import { useNavigate } from 'react-router-dom';

const PublicRouters = (props) => {
    let { authUserData } = useContext(contextAPI)
    console.log("authUserData in public routes:", authUserData);

    let navigate = useNavigate()

    if (authUserData === null && !window.localStorage.getItem("TOKEN")) {
        return <> {props.children} </>
    } else {
        navigate('/')
    }
    return (
        <div>PublicRouters</div>
    )
}

export default PublicRouters