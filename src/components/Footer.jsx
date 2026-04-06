import React from 'react'
import ImgLOGO from '../assets/img/logo-white.png'
import { FaInstagram , FaDribbble , FaTwitter , FaYoutube } from "react-icons/fa6";
import { FaRegPaperPlane } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='bg-[#263238] p-10'>
        <div className='container mx-auto max-w-330 flex flex-col md:flex-row justify-between'>
            <div className='mb-10'>
                <img src={ImgLOGO} alt="" />
                <p className='my-10 text-white'>Copyright © 2020 Nexcent ltd. <br />
                    All rights reserved
                </p>
                <ul className='flex md:flex-row'>
                    <li className='mr-10'><a href="#" className='text-white text-2xl'><FaInstagram/></a></li>
                    <li className='mr-10'><a href="#" className='text-white text-2xl'><FaDribbble/></a></li>
                    <li className='mr-10'><a href="#" className='text-white text-2xl'><FaTwitter/></a></li>
                    <li className='mr-10'><a href="#" className='text-white text-2xl'><FaYoutube/></a></li>
                </ul>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-3'>
                <ul className='mb-10 md:mb-0'>
                    <h1 className='text-white text-[20px] font-semibold mb-5'>Company</h1>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>About us</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Blog</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Contact us</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Pricing</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Testimonials</a></li>
                </ul>

                <ul className='mb-10 md:mb-0'>
                    <h1 className='text-white text-[20px] font-semibold mb-5'>Support</h1>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Help center</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Terms of service</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Legal</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Privacy policy</a></li>
                    <li className='mb-2'><a href="#" className='text-[#F5F7FA] text-[14px]'>Status</a></li>
                </ul>
                
                <div>
                    <h1 className='text-white text-[20px] font-semibold mb-5'>Stay up to date</h1>
                    <div className='relative inline-block'>
                        <form action="">
                            <input type="text" className='bg-white/20 text-white text-[14px] px-3 py-2 rounded-xl' placeholder='Your email address'/>
                            <button className='text-white absolute top-2.5 right-2.5 cursor-pointer' type='submit'><FaRegPaperPlane /></button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Footer