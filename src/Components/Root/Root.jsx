import React from 'react';
import Header from '../Header/Header';
import { Outlet } from 'react-router';
import SideBar from '../SideBar/SideBar';
import Footer from '../Footer/Footer';
import { ToastContainer } from 'react-toastify';

const Root = () => {
    return (
        <div className='max-w-7xl mx-auto'>
          <Header/>
         <div className='flex items-center gap-10'> <SideBar/>
          <Outlet></Outlet></div>
          <Footer></Footer>
          <ToastContainer></ToastContainer>
        </div>
    
    );
};

export default Root;