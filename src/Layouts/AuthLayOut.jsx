import React from 'react';
import NavBar from '../Components/NavBar';
import { Outlet } from 'react-router';

const AuthLayOut = () => {
    return (
      <div className="min-h-screen  bg-[url('/images/Rectangle_1.png')] bg-no-repeat bg-cover bg-[#C4C4C4]">
        <div className=" min-h-screen bg-[rgba(0,0,0,0.7)]/70">
          <header>
            <NavBar></NavBar>
          </header>
          <main>
            <Outlet></Outlet>
          </main>
        </div>
      </div>
    );
};

export default AuthLayOut;