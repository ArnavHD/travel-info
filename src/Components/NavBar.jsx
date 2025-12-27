import React from "react";
import logo from "/images/logo.png"
import { NavLink } from "react-router";

const NavBar = () => {
  return (
    <div className="h-16  flex justify-around items-center mx-36">
      <div>
        <img
          className="w-24 h-12 filter invert brightness-0"
          src={logo}
          alt=""
        />
      </div>
      <div className="w-96 ">
        <label className="input border-white bg-white/20">
          <svg
            className="h-[1em] opacity-100 text-white"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input className="placeholder-white" type="search" required placeholder="Search Your Destination" />
        </label>
      </div>
      <div className="flex justify-around space-x-5 text-white">
        <NavLink to="/news">News</NavLink>
        <NavLink to="/destination">Destination</NavLink>
        <NavLink to="/blog">Blog</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
      <div>
        <button className="bg-[#F9A51A] py-2 px-5 btn border-none shadow-none">
          Login
        </button>
      </div>
    </div>
  );
};

export default NavBar;
