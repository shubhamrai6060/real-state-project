import React, { useEffect } from "react";
import {useNavigate} from 'react-router-dom';
import NavBar from "./components/landingComponents/NavBar";
const NotFound=()=>{
const navigate=useNavigate();
useEffect(()=>{
//navigate('/login');
})

    return(
        <>
        <NavBar/>
        <div className="row">
            <div className="col-sm-2"></div>
            <div className="col-sm-8">
                <img height='100%' width='100%' src="/src/assets/notfound.jpg"/>
            </div>
            <div className="col-sm-2"></div>
        </div>
        </>
    )
}
export default NotFound;