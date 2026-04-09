import React from "react";
import { Link, NavLink } from "react-router";
import { toast } from "react-toastify";

const User = ({ user }) => {
  // console.log(user)
  const { id, name, email } = user;
  return (
    <div className=" border-2 border-yellow-400 rounded-xl px-4 py-2 m-2 text-white bg-blue-400 font-bold shadow-md">
      <h1>Name:{name}</h1>
      <h3>Email:{email}</h3>


    <Link onClick={()=>toast("Yahhoo Learn More button click")} to={`/users/${id}`}>  <button className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transform transition duration-300">
        Learn more
      </button>
      </Link>

    
    </div>
  );
};

export default User;
