import React, { useState } from "react";
import Logo from "../assets/img/logo-black.png";
import { FaBars } from "react-icons/fa";

const Navbar = () => {

    const [toggle , setToggle] = useState(false)
    const updatetoggle = () =>{
        setToggle(!toggle)
    }

    return (
    <nav className="bg-[#F5F7FA] ">
      <div className="container mx-auto max-w-330 relative h-auto p-10 flex flex-col md:flex-row md:justify-between md:items-center md:h-20">
        {/* Logo */}
        <div>
          <a href="#">
            <img src={Logo} alt="" />
          </a>
        </div>
        {/* Menu */}
        <ul className={`${!toggle? 'hidden' : 'flex' } flex flex-col my-5 md:flex md:flex-row`}>
            <li className="my-2 md:mx-5"><a href="#">Home</a></li>
            <li className="my-2 md:mx-5"><a href="#">Service</a></li>
            <li className="my-2 md:mx-5"><a href="#">Feature</a></li>
            <li className="my-2 md:mx-5"><a href="#">Product</a></li>
            <li className="my-2 md:mx-5"><a href="#">Testimonial</a></li>
            <li className="my-2 md:mx-5"><a href="#">FAQ</a></li>
        </ul>
        {/* Login & SignUp */}
        <ul className={`${!toggle? 'hidden' : 'flex' } flex flex-col my-5 md:flex md:flex-row`}>
            <li className="my-2 md:mx-5"><a className="inline-flex justify-center items-center px-2 py-2 text-[#4CAF4F]" href="">Login</a></li>
            <li className="my-2 md:mx-5"><a className="bg-[#4CAF4F] inline-flex justify-center items-center px-4 py-2 text-white rounded-md " href="">Sign Up</a></li>
        </ul>
        {/* MenuIcon */}
        <FaBars onClick={updatetoggle} className="absolute right-5 text-xl md:hidden"/>
      </div>
    </nav>
  );
};

export default Navbar;
