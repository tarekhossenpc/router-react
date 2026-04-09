import React from 'react';
import { useLoaderData, useNavigate } from 'react-router';
import "./UserDetails.css"

const UserDetails = () => {
const userMoreData = useLoaderData();
const {name,website} = userMoreData ;
const navigate = useNavigate()
    
    return (
        <div className='size' style={{}}>
            <h1>Hello userdetails!!!</h1>
            <h1>Name:{name}</h1>
            <h3>Website:{website}</h3>
            <button onClick={()=>navigate("/")}>GO BACK</button>
        </div>
    );
};

export default UserDetails;