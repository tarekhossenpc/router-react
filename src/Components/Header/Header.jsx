import React from "react";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
const notify = () =>{

  toast("WoW So Easy!!!!")
  
}
const Header = () => {
  
  
  return (
    <div>
      <header className="bg-blue-200 text-white ">
        <div className="max-w-7xl mx-auto px-4 py-2 shadow-md flex justify-between ">
          <h1 className="text-2xl font-bold text-green-500">My App</h1>
          <nav className="flex space-x-5 items-center text-red-500">
            <NavLink to="/" onClick={notify} className="hover:bg-gray-100">
              HOME
            </NavLink>
            <NavLink to="/blog" className="hover:bg-gray-100">
              BLOGS
            </NavLink>
            <NavLink to="/about" className="hover:bg-gray-100">
              About
            </NavLink>
            <NavLink to="/posts" className="hover:bg-gray-100">
              Posts
            </NavLink>
            <NavLink to="/users" onClick={()=>toast("Wow users button clicked!!!")} className="hover:bg-gray-100">
              Users
            </NavLink>
          </nav>
          {/* button */}
          <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-green-200 ">
            LOG IN
          </button>
        </div>
      </header>
    </div>
  );
};

export default Header;
