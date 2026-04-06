import React from 'react'
import HerderIMG from '../assets/img/header-img.png'

const Header = () => {
  return (
    <div className='bg-[#F5F7FA] h-auto md:h-150 flex items-center'>
        <div className='container mx-auto max-w-330 p-10 flex flex-col md:flex-row md:p-0 md:justify-between md:items-center'>
            <div>
                <h1 className='text-[64px] font-semibold text-[#4D4D4D] leading-none'>Lessons and insights <br /> <span className='text-[#4CAF4F]'> from 8 years </span></h1>
                <p className='text-[#717171] mt-5'>Where to grow your business as a photographer: site or social media?</p>
                <a href="#" className="bg-[#4CAF4F] inline-flex justify-center items-center px-8 py-3 mt-10 text-white rounded-md">Register</a>
            </div>
            <div>
                <img src={HerderIMG} alt="" />
            </div>
        </div>
    </div>
  )
}

export default Header