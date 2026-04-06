import React from 'react'
import { HiArrowNarrowRight } from "react-icons/hi";

const Demo = () => {
  return (
    <div className='bg-[#F5F7FA] flex justify-center text-center py-10'>
        <div className='container mx-auto max-w-330'>
            <h1 className='text-[64px] text-[#263238] font-semibold leading-20'>Pellentesque suscipit <br /> fringilla libero eu.</h1>
            <a href="#" className="bg-[#4CAF4F] inline-flex justify-center items-center px-4 py-3 mt-5 text-white rounded-md ">Get a Demo <HiArrowNarrowRight className='ml-3'/></a>
        </div>
    </div>
  )
}

export default Demo